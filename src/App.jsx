import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import KnotCanvas from "./components/KnotCanvas.jsx";
import UI from "./components/UI.jsx";
import { braidToDiagram } from "./core/braid.js";
import {
  gaussToDiagram,
  isGaussText,
  parseGauss,
  TABLE_MAX_CROSSINGS,
} from "./core/gauss.js";
import { colorCurves } from "./core/knotColor.js";
import { diagramToCurves } from "./core/lift.js";
import { presets } from "./core/library.js";
import { parseBraid } from "./core/notation.js";
import { isPDText, parsePD } from "./core/pd.js";
import { isDTText, parseDT } from "./core/dt.js";
import { isConwayText, parseConway } from "./core/conway.js";
import { braidToGauss, gaussToBraid } from "./core/gaussToBraid.js";
import { ambiances } from "./gl/ambiances.js";
import { buildTube } from "./gl/tube.js";

const DEFAULT_BRAID = "1 1 1";
// Gauss is the default notation; the trefoil code matches the trefoil braid.
const DEFAULT_GAUSS = "-1, 3, -2, 1, -3, 2";
const DEFAULT_PD = "X[6, 3, 1, 4] X[4, 1, 5, 2] X[2, 5, 3, 6]";
const DEFAULT_DT = "[4, 6, 2]";
const DEFAULT_CONWAY = "[3]";
const DEFAULT_OPTIONS = {
  density: "simple",
  readable: false,
  spin: true,
  showDiagram: true,
  expanded: false,
  mode: "view",
  height: 0.8,
  radius: 0.09,
  roundness: 1.5,
  liftSharp: 0.5,
  smooth: 0,
  color: [0.35, 0.72, 1.0],
  colorBy: "quandle",
  quandle: "auto",
  ambiance: "neon",
  shading: "ads",
  projection: "perspective",
  fov: 48,
  bloom: true,
  glowStrength: 1.4,
  glowThreshold: 0.5,
  glowBlur: 2.2,
  exposure: 1.05,
  wireframe: false,
  ambient: 0.22,
  specular: 0.55,
  shininess: 40,
  metalness: 0.1,
  roughness: 0.6,
  supersampling: 1,
  detail: 48,
  liftAnim: 0,
  liftSpeed: 0.5,
  liftChaos: 0.1,
  showPresets: false,
};

const encode = (value) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))));
const decode = (hash) =>
  JSON.parse(
    new TextDecoder().decode(
      Uint8Array.from(atob(hash), (c) => c.charCodeAt(0)),
    ),
  );

// Text matching a library preset's Gauss code verbatim parses with the
// table cap: preset clicks, shared links and restored history carry codes
// past the typed-input default. Edited text falls back to the default.
const presetGaussCodes = new Set(presets.map((p) => p.gauss).filter(Boolean));
const parseText = (text, mode) =>
  mode === "gauss" && presetGaussCodes.has(String(text ?? "").trim())
    ? parseGauss(text, { maxCrossings: TABLE_MAX_CROSSINGS })
    : mode === "gauss"
      ? parseGauss(text)
      : mode === "pd"
        ? parsePD(text)
        : mode === "dt"
          ? parseDT(text)
          : mode === "conway"
            ? parseConway(text)
            : parseBraid(text);

// Bracketed forms distinguish the table notations from a braid word.
const resolveMode = (saved) =>
  ["braid", "gauss", "pd", "dt", "conway"].includes(saved.m)
    ? saved.m
    : isGaussText(saved.b)
      ? "gauss"
      : isPDText(saved.b)
        ? "pd"
        : isDTText(saved.b)
          ? "dt"
          : isConwayText(saved.b)
            ? "conway"
            : "braid";
const planarMode = (mode) => mode === "gauss" || mode === "pd" || mode === "dt";

// Old saved states carry a second master switch, 'glow', that was ANDed
// with 'bloom' by the renderer. Fold it into the single toggle so legacy
// links keep their exact look, then drop the dead key.
function foldLegacyGlow(options, saved) {
  if (!saved || !("glow" in saved)) return;
  options.bloom = options.bloom !== false && saved.glow !== false;
  delete options.glow;
}

// Quandle coloring is the default and "off" is no longer a mode: legacy
// links carrying colorBy "none" fold into the default.
function foldLegacyColorBy(options) {
  if (options.colorBy === "none") options.colorBy = "quandle";
}

function initialState() {
  let saved = {};
  try {
    if (window.location.hash) saved = decode(window.location.hash.slice(1));
  } catch (e) {
    console.warn("Ignoring invalid link state", e);
  }
  // The notation toggle decides which parser reads the text. Links saved
  // before the toggle carried no mode: a bracketed code was a Gauss code,
  // anything else a braid word. A fresh visit starts in Gauss mode.
  const hasText = typeof saved.b === "string";
  const inputMode = hasText ? resolveMode(saved) : "gauss";
  const fallback =
    inputMode === "gauss"
      ? DEFAULT_GAUSS
      : inputMode === "pd"
        ? DEFAULT_PD
        : inputMode === "dt"
          ? DEFAULT_DT
          : inputMode === "conway"
            ? DEFAULT_CONWAY
            : DEFAULT_BRAID;
  const braid = hasText ? saved.b : fallback;
  const isGauss = planarMode(inputMode);
  const parsed = parseText(braid, inputMode);
  const options = { ...DEFAULT_OPTIONS, ...(saved.o ?? {}) };
  options.showPresets = false;
  foldLegacyGlow(options, saved.o);
  foldLegacyColorBy(options);
  const ok = parsed.state === "ok";
  let diagram;
  let source = "preset";
  if (ok) {
    try {
      diagram = isGauss
        ? gaussToDiagram(parsed.tokens, undefined, options.roundness)
        : braidToDiagram(parsed.tokens, undefined, options.roundness);
      source = isGauss ? inputMode : "preset";
    } catch (e) {
      console.warn("Ignoring unsolvable link state", e);
      diagram = braidToDiagram(parseBraid(DEFAULT_BRAID).tokens);
    }
  } else {
    diagram = braidToDiagram(parseBraid(DEFAULT_BRAID).tokens);
  }
  return {
    braid: ok ? braid : fallback,
    diagram,
    source,
    inputMode,
    options,
  };
}

export default function App() {
  const [initial] = useState(initialState);
  const [braidText, setBraidText] = useState(initial.braid);
  const [braidNote, setBraidNote] = useState("");
  const [inputMode, setInputMode] = useState(initial.inputMode);
  const [knot, setKnot] = useState(initial.diagram);
  const [source, setSource] = useState(initial.source);
  const [options, setOptions] = useState(initial.options);
  const cameraRef = useRef(null);

  const parse = useMemo(
    () => parseText(braidText, inputMode),
    [braidText, inputMode],
  );
  // Integrated animation phase: Lift Anim is the speed, accumulated per
  // frame so changing or re-enabling it never snaps the curve.
  const animPhase = useRef(0);
  const [animTime, setAnimTime] = useState(0);
  useEffect(() => {
    if (!options.liftAnim) return;
    let last = performance.now();
    let frame;
    const tick = (now) => {
      const dt = Math.min(0.1, (now - last) * 0.001);
      last = now;
      animPhase.current += dt * options.liftAnim;
      setAnimTime(animPhase.current);
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [options.liftAnim]);
  // Detail = radial segments of the tube; the longitudinal sampling follows
  // so both directions gain resolution together
  // Colors must resample at the very same step to stay ring-aligned.
  const detail = options.detail ?? 48;
  const sampleStep = 2.4 / detail;
  const curves = useMemo(
    () =>
      diagramToCurves(knot, {
        height: options.height,
        time: animTime,
        waveScale: options.liftSpeed ?? 1,
        animChaos: options.liftChaos ?? 0,
        sampleStep,
        liftSharp: options.liftSharp ?? 0.5,
        smooth: options.smooth ?? 0,
      }),
    [
      knot,
      options.height,
      animTime,
      options.liftSpeed,
      options.liftChaos,
      options.liftSharp,
      options.smooth,
      sampleStep,
    ],
  );
  const mesh = useMemo(() => {
    const curveColors = colorCurves(knot, {
      colorBy: options.colorBy,
      color: options.color,
      sampleStep,
      quandleId: options.quandle,
    });
    return buildTube(curves, options.radius, detail, curveColors);
  }, [
    curves,
    knot,
    options.radius,
    options.colorBy,
    options.color,
    options.quandle,
    detail,
    sampleStep,
  ]);

  // A flipped crossing cannot be written as a braid word: compare the live
  // diagram against the word's canonical closure to flag the stale input.
  const wordStale = useMemo(() => {
    // Gauss codes reconstruct the diagram they were drawn from; the word
    // never describes it, so staleness does not apply.
    if (
      source === "draw" ||
      source === "gauss" ||
      source === "pd" ||
      source === "dt" ||
      inputMode !== "braid" ||
      parse.state !== "ok"
    )
      return false;
    const canonical = braidToDiagram(parse.tokens);
    const live = knot.crossings;
    if (live.length !== canonical.crossings.length) return true;
    return live.some(
      (c, i) =>
        c.over.pointIndex !== canonical.crossings[i].over.pointIndex ||
        c.under.pointIndex !== canonical.crossings[i].under.pointIndex,
    );
  }, [knot, source, inputMode, parse]);

  const setOption = useCallback((key, value) => {
    setOptions((prev) =>
      prev[key] === value ? prev : { ...prev, [key]: value },
    );
  }, []);

  // Read the text under the given notation and adopt it when valid; the
  // diagram only changes on a successful parse, so typing never blanks the
  // view.
  const applyText = useCallback(
    (text, notation) => {
      setBraidText(text);
      setBraidNote("");
      const parsed = parseText(text, notation);
      if (parsed.state !== "ok") return;
      try {
        if (planarMode(notation)) {
          setKnot(
            gaussToDiagram(
              parsed.tokens,
              notation === "dt"
                ? "DT code"
                : notation === "pd"
                  ? "PD code"
                  : undefined,
              options.roundness,
            ),
          );
          setSource(notation);
        } else {
          setKnot(
            braidToDiagram(
              parsed.tokens,
              notation === "conway" ? "Conway" : undefined,
              options.roundness,
            ),
          );
          setSource("braid");
        }
        setOptions((prev) => ({ ...prev, mode: "view" }));
      } catch (e) {
        console.warn("Could not lay out this Gauss code", e);
      }
    },
    [options.roundness],
  );

  const onBraidChange = useCallback(
    (text) => applyText(text, inputMode),
    [applyText, inputMode],
  );

  // The β = / G = label toggles the notation. The current text is re-read
  // under the new one — usually showing what does not parse, rather than
  // silently clearing it.
  const onToggleNotation = useCallback(() => {
    const modes = ["gauss", "braid", "pd", "dt", "conway"];
    const next = modes[(modes.indexOf(inputMode) + 1) % modes.length];
    setInputMode(next);
    setBraidNote("");
    applyText(braidText, next);
  }, [applyText, inputMode, braidText]);

  // Derive a braid word from the current Gauss code. The converter only
  // returns a word whose closure matches the diagram's determinant and
  // quandle coloring counts; otherwise the note says so, honestly.
  const onToBraid = useCallback(() => {
    if (!planarMode(inputMode) || parse.state !== "ok") return;
    try {
      const result = gaussToBraid(parse.tokens);
      if (!result) {
        setBraidNote("no verified β found");
        return;
      }
      const strands = Math.max(...result.tokens.map((t) => t.index)) + 1;
      setBraidText(result.text);
      setInputMode("braid");
      setKnot(
        braidToDiagram(
          result.tokens,
          ["Gauss code", "PD code", "DT code"].includes(knot.name)
            ? "Braid"
            : knot.name,
          options.roundness,
        ),
      );
      setSource("braid");
      setOptions((prev) => ({ ...prev, mode: "view" }));
      setBraidNote(
        `β checked · ${strands} ${strands === 1 ? "strand" : "strands"}`,
      );
    } catch (e) {
      setBraidNote("could not derive a braid word");
      console.warn("Gauss to braid conversion failed", e);
    }
  }, [inputMode, parse, knot.name, options.roundness]);

  // The reverse action reads the closure's crossing visits into an oriented
  // Gauss code, accepting it only after the same invariant checks.
  const onToGauss = useCallback(() => {
    if (
      (inputMode !== "braid" && inputMode !== "conway") ||
      parse.state !== "ok"
    )
      return;
    try {
      const result = braidToGauss(parse.tokens);
      if (!result) {
        setBraidNote("no verified G code found");
        return;
      }
      setBraidText(result.text);
      setInputMode("gauss");
      setKnot(
        gaussToDiagram(
          result.comps,
          knot.name === "Braid" ? "Gauss code" : knot.name,
          options.roundness,
        ),
      );
      setSource("gauss");
      setOptions((prev) => ({ ...prev, mode: "view" }));
      const comps = result.comps.length;
      setBraidNote(
        `G checked · ${comps} ${comps === 1 ? "component" : "components"}`,
      );
    } catch (e) {
      setBraidNote("could not derive a Gauss code");
      console.warn("Braid to Gauss conversion failed", e);
    }
  }, [inputMode, parse, knot.name, options.roundness]);

  const onPreset = useCallback(
    (preset) => {
      setOptions((prev) => ({ ...prev, showPresets: false, mode: "view" }));
      if (preset.gauss) {
        setBraidText(preset.gauss);
        setInputMode("gauss");
        try {
          setKnot(
            gaussToDiagram(
              parseGauss(preset.gauss, {
                maxCrossings: TABLE_MAX_CROSSINGS,
              }).tokens,
              preset.name,
              options.roundness,
            ),
          );
          setSource("gauss");
          return;
        } catch (e) {
          // A code the layout engine cannot place falls back to the braid.
          console.warn("Preset Gauss code fell back to its braid word", e);
          // Links carry no braid word: keep the code in the editor rather
          // than drawing the empty word's circle over it.
          if (!preset.braid) return;
        }
      }
      setBraidText(preset.braid);
      setInputMode("braid");
      const tokens = parseBraid(preset.braid).tokens;
      setKnot(braidToDiagram(tokens, preset.name, options.roundness));
      setSource("preset");
    },
    [options.roundness],
  );

  const onDraw = useCallback((diagram) => {
    setKnot(diagram);
    setSource("draw");
  }, []);

  const onFlip = useCallback((index) => {
    setKnot((prev) => ({
      ...prev,
      crossings: prev.crossings.map((c, i) =>
        i === index ? { ...c, over: c.under, under: c.over } : c,
      ),
    }));
  }, []);

  // Roundness shapes both planar reconstructions, so a change has to
  // rebuild the diagram, not just the lift. Drawn diagrams carry their own
  // geometry and stay untouched. A code the layout engine cannot place at
  // the new value keeps the previous drawing; the rebuild redraws the code
  // as written, so manual crossing flips do not survive it. The ref skips
  // the mount run and the re-runs caused by the other dependencies.
  const roundnessApplied = useRef(options.roundness);
  useEffect(() => {
    if (roundnessApplied.current === options.roundness) return;
    roundnessApplied.current = options.roundness;
    if (source === "draw" || parse.state !== "ok") return;
    try {
      setKnot(
        planarMode(inputMode)
          ? gaussToDiagram(parse.tokens, knot.name, options.roundness)
          : braidToDiagram(parse.tokens, knot.name, options.roundness),
      );
    } catch (e) {
      console.warn("Could not relayout the diagram at this roundness", e);
    }
  }, [options.roundness, source, inputMode, parse, knot]);

  useEffect(() => {
    const state = {
      b: braidText,
      o: { ...options, showPresets: false },
      m: inputMode,
    };
    try {
      window.history.replaceState(null, "", `#${encode(state)}`);
    } catch (e) {
      console.warn("Could not save link state", e);
    }
  }, [braidText, options, inputMode]);

  useEffect(() => {
    const onPop = () => {
      try {
        if (!window.location.hash) return;
        const saved = decode(window.location.hash.slice(1));
        if (typeof saved.b === "string") {
          // Links saved before the notation toggle carried no mode.
          const notation = resolveMode(saved);
          setInputMode(notation);
          applyText(saved.b, notation);
        }
        if (saved.o)
          setOptions((prev) => {
            const next = { ...prev, ...saved.o, showPresets: false };
            foldLegacyGlow(next, saved.o);
            foldLegacyColorBy(next);
            return next;
          });
      } catch (e) {
        console.warn("Could not restore link state", e);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [applyText]);

  return (
    <>
      <KnotCanvas
        mesh={mesh}
        spin={options.spin}
        options={options}
        cameraRef={cameraRef}
      />
      <UI
        braidText={braidText}
        parse={parse}
        knot={knot}
        source={source}
        wordStale={wordStale}
        inputMode={inputMode}
        options={options}
        setOption={setOption}
        onBraidChange={onBraidChange}
        onToggleNotation={onToggleNotation}
        onToBraid={onToBraid}
        onToGauss={onToGauss}
        braidNote={braidNote}
        onPreset={onPreset}
        onDraw={onDraw}
        onFlip={onFlip}
        onAmbiance={(name) => {
          const preset = ambiances[name];
          if (!preset) return;
          setOptions((prev) => ({
            ...prev,
            ...preset,
            ambiance: name,
            supersampling: prev.supersampling,
          }));
        }}
        cameraRef={cameraRef}
      />
    </>
  );
}
