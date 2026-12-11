import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import KnotCanvas from "./components/KnotCanvas.jsx";
import UI from "./components/UI.jsx";
import { braidToDiagram } from "./core/braid.js";
import { gaussToDiagram, isGaussText, parseGauss } from "./core/gauss.js";
import { colorCurves } from "./core/knotColor.js";
import { diagramToCurves } from "./core/lift.js";
import { parseBraid } from "./core/notation.js";
import { ambiances } from "./gl/ambiances.js";
import { buildTube } from "./gl/tube.js";

const DEFAULT_BRAID = "1 1 1";
const DEFAULT_OPTIONS = {
  density: "simple",
  readable: false,
  spin: true,
  showDiagram: true,
  expanded: false,
  mode: "view",
  height: 0.8,
  radius: 0.09,
  color: [0.35, 0.72, 1.0],
  colorBy: "component",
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
  detail: 24,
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

// Old saved states carry a second master switch, 'glow', that was ANDed
// with 'bloom' by the renderer. Fold it into the single toggle so legacy
// links keep their exact look, then drop the dead key.
function foldLegacyGlow(options, saved) {
  if (!saved || !("glow" in saved)) return;
  options.bloom = options.bloom !== false && saved.glow !== false;
  delete options.glow;
}

function initialState() {
  let saved = {};
  try {
    if (window.location.hash) saved = decode(window.location.hash.slice(1));
  } catch (e) {
    console.warn("Ignoring invalid link state", e);
  }
  const braid = typeof saved.b === "string" ? saved.b : DEFAULT_BRAID;
  // Gauss codes (square-bracketed) and braid words share one input; the
  // brackets decide which parser reads the text.
  const isGauss = isGaussText(braid);
  const parsed = isGauss ? parseGauss(braid) : parseBraid(braid);
  const options = { ...DEFAULT_OPTIONS, ...(saved.o ?? {}) };
  options.showPresets = false;
  foldLegacyGlow(options, saved.o);
  const ok = parsed.state === "ok";
  let diagram;
  let source = "preset";
  if (ok) {
    try {
      diagram = isGauss
        ? gaussToDiagram(parsed.tokens)
        : braidToDiagram(parsed.tokens);
      source = isGauss ? "gauss" : "preset";
    } catch (e) {
      console.warn("Ignoring unsolvable link state", e);
      diagram = braidToDiagram(parseBraid(DEFAULT_BRAID).tokens);
    }
  } else {
    diagram = braidToDiagram(parseBraid(DEFAULT_BRAID).tokens);
  }
  return {
    braid: ok ? braid : DEFAULT_BRAID,
    diagram,
    source,
    options,
  };
}

export default function App() {
  const [initial] = useState(initialState);
  const [braidText, setBraidText] = useState(initial.braid);
  const [knot, setKnot] = useState(initial.diagram);
  const [source, setSource] = useState(initial.source);
  const [options, setOptions] = useState(initial.options);
  const cameraRef = useRef(null);

  const parse = useMemo(
    () =>
      isGaussText(braidText) ? parseGauss(braidText) : parseBraid(braidText),
    [braidText],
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
  // so both directions gain resolution together (24 reproduces the old 0.1).
  // Colors must resample at the very same step to stay ring-aligned.
  const detail = options.detail ?? 24;
  const sampleStep = 2.4 / detail;
  const curves = useMemo(
    () =>
      diagramToCurves(knot, {
        height: options.height,
        time: animTime,
        waveScale: options.liftSpeed ?? 1,
        animChaos: options.liftChaos ?? 0,
        sampleStep,
      }),
    [
      knot,
      options.height,
      animTime,
      options.liftSpeed,
      options.liftChaos,
      sampleStep,
    ],
  );
  const mesh = useMemo(() => {
    const curveColors = colorCurves(knot, {
      colorBy: options.colorBy,
      color: options.color,
      sampleStep,
    });
    return buildTube(curves, options.radius, detail, curveColors);
  }, [
    curves,
    knot,
    options.radius,
    options.colorBy,
    options.color,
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
      isGaussText(braidText) ||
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
  }, [knot, source, braidText, parse]);

  const setOption = useCallback((key, value) => {
    setOptions((prev) =>
      prev[key] === value ? prev : { ...prev, [key]: value },
    );
  }, []);

  const onBraidChange = useCallback((text) => {
    setBraidText(text);
    if (isGaussText(text)) {
      const parsed = parseGauss(text);
      if (parsed.state === "ok") {
        try {
          setKnot(gaussToDiagram(parsed.tokens));
          setSource("gauss");
          setOptions((prev) => ({ ...prev, mode: "view" }));
        } catch (e) {
          console.warn("Could not lay out this Gauss code", e);
        }
      }
      return;
    }
    const result = parseBraid(text);
    if (result.state === "ok") {
      setKnot(braidToDiagram(result.tokens));
      setSource("braid");
      setOptions((prev) => ({ ...prev, mode: "view" }));
    }
  }, []);

  const onPreset = useCallback((preset) => {
    setBraidText(preset.braid);
    const tokens = parseBraid(preset.braid).tokens;
    setKnot(braidToDiagram(tokens, preset.name));
    setSource("preset");
    setOptions((prev) => ({ ...prev, showPresets: false, mode: "view" }));
  }, []);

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

  useEffect(() => {
    const state = { b: braidText, o: { ...options, showPresets: false } };
    try {
      window.history.replaceState(null, "", `#${encode(state)}`);
    } catch (e) {
      console.warn("Could not save link state", e);
    }
  }, [braidText, options]);

  useEffect(() => {
    const onPop = () => {
      try {
        if (!window.location.hash) return;
        const saved = decode(window.location.hash.slice(1));
        if (typeof saved.b === "string") onBraidChange(saved.b);
        if (saved.o)
          setOptions((prev) => {
            const next = { ...prev, ...saved.o, showPresets: false };
            foldLegacyGlow(next, saved.o);
            return next;
          });
      } catch (e) {
        console.warn("Could not restore link state", e);
      }
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, [onBraidChange]);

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
        options={options}
        setOption={setOption}
        onBraidChange={onBraidChange}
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
