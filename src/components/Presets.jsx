import { useEffect, useMemo, useRef, useState } from "react";
import {
  presets,
  katlasNote,
  thistlethwaiteNote,
  torusNote,
} from "../core/library.js";
import { parseBraid } from "../core/notation.js";
import {
  parseGauss,
  gaussToDiagram,
  TABLE_MAX_CROSSINGS,
} from "../core/gauss.js";
import { braidToDiagram } from "../core/braid.js";
import { resampleClosed } from "../core/geometry.js";
import { colorCurves } from "../core/knotColor.js";
import { NOTATIONS } from "../core/convert.js";
import {
  presetNotations,
  cachedPresetNotations,
} from "../core/presetNotations.js";
import { closeIcon, searchIcon } from "./icons.jsx";

// Same labels the input field gives each notation, so a code reads the same
// in the library as in the editor.
const NOTATION_LABELS = {
  gauss: "G =",
  braid: "β =",
  pd: "PD =",
  dt: "DT =",
  conway: "C =",
};

// Thumbnails are reconstructed once per preset per roundness setting and
// kept here: reopening the library or collapsing a group never pays for the
// layout search again.
const thumbCache = new Map();

function buildThumbDiagram(preset, roundness) {
  const key = `${preset.id ?? preset.braid}@${roundness}`;
  if (thumbCache.has(key)) return thumbCache.get(key);
  let diagram = null;
  if (preset.gauss) {
    try {
      const parsed = parseGauss(preset.gauss, {
        maxCrossings: TABLE_MAX_CROSSINGS,
      });
      if (parsed.state === "ok")
        diagram = gaussToDiagram(parsed.tokens, "thumb", roundness);
    } catch {
      diagram = null;
    }
  }
  if (!diagram) {
    try {
      // The empty word is the unknot: a plain circle.
      const parsed = parseBraid(preset.braid);
      diagram = braidToDiagram(parsed.tokens, "thumb", roundness);
    } catch {
      diagram = null;
    }
  }
  thumbCache.set(key, diagram);
  return diagram;
}

function viewBoxOf(diagram) {
  const points = diagram.components.flatMap((c) => c.points);
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const minX = Math.min(...xs) - 0.4;
  const maxX = Math.max(...xs) + 0.4;
  const minY = Math.min(...ys) - 0.4;
  const maxY = Math.max(...ys) + 0.4;
  return `${minX} ${minY} ${maxX - minX} ${maxY - minY}`;
}

// Reconstruction costs a few milliseconds per knot, so a thumbnail is only
// built once its slot scrolls near the viewport.
//
// Thumbnails mirror the main view's coloring: the same quandle lookup
// (cached per diagram and quandle in core/quandle.js) and the same
// swatch-derived palette, resampled at this step. Falls back to the plain
// monochrome stroke while the diagram is absent or no coloring was found.
const THUMB_STEP = 0.06;

// One stroked path per maximal run of equally colored points along the
// closed curve. Runs meet at shared endpoints, so the joins stay seamless;
// the curve is rotated to a run boundary first so no run wraps the seam.
function thumbRuns(flat, rgb) {
  const n = flat.length;
  const key = (i) => rgb[(i + n) % n].join(",");
  let start = -1;
  for (let i = 0; i < n; i++) {
    if (key(i) !== key(i - 1)) {
      start = i;
      break;
    }
  }
  const pathOf = (from, to) => {
    const count = ((((to - from) % n) + n) % n) + 1;
    let d = "";
    for (let k = 0; k < count; k++) {
      const p = flat[(from + k) % n];
      d += `${k ? "L" : "M"} ${p[0]} ${p[1]}`;
    }
    return d;
  };
  if (start < 0) return [{ d: pathOf(0, n - 1) + " Z", rgb: rgb[0] }];
  const runs = [];
  let runStart = start;
  for (let k = 1; k <= n; k++) {
    const i = (start + k) % n;
    if (k === n || key(i) !== key(i - 1)) {
      runs.push({ d: pathOf(runStart, i), rgb: rgb[runStart] });
      runStart = i;
    }
  }
  return runs;
}

// Per-component { d, stroke } paths for the quandle coloring, aligned with
// the components colorCurves keeps (those with at least 3 raw points).
function thumbColoredPaths(diagram, color, quandleId) {
  const cols = colorCurves(diagram, {
    colorBy: "quandle",
    color,
    sampleStep: THUMB_STEP,
    quandleId,
  });
  if (!cols) return null;
  const paths = [];
  let ci = 0;
  for (const comp of diagram.components) {
    if (comp.points.length < 3) continue; // colorCurves skips these too
    const rgb = cols[ci++];
    const flat = resampleClosed(comp.display ?? comp.points, THUMB_STEP);
    for (const run of thumbRuns(flat, rgb)) {
      const stroke = `rgb(${run.rgb.map((v) => Math.round(v * 255)).join(",")})`;
      paths.push({ d: run.d, stroke });
    }
  }
  return paths;
}

function Thumb({ preset, color, quandleId, roundness }) {
  const host = useRef(null);
  const [diagram, setDiagram] = useState(
    () => thumbCache.get(`${preset.id ?? preset.braid}@${roundness}`) ?? null,
  );
  const painted = useMemo(
    () => (diagram ? thumbColoredPaths(diagram, color, quandleId) : null),
    [diagram, color, quandleId],
  );
  const [nearby, setNearby] = useState(false);
  useEffect(() => {
    const el = host.current;
    if (!el || nearby) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNearby(true);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [nearby]);
  useEffect(() => {
    if (nearby) setDiagram(buildThumbDiagram(preset, roundness));
  }, [nearby, preset, roundness]);
  return (
    <span className="preset-thumb" ref={host}>
      {diagram ? (
        <svg viewBox={viewBoxOf(diagram)} preserveAspectRatio="xMidYMid meet">
          {painted
            ? painted.map((run, k) => (
                <path
                  key={k}
                  d={run.d}
                  fill="none"
                  stroke={run.stroke}
                  strokeWidth={0.08}
                  strokeLinejoin="round"
                />
              ))
            : diagram.components.map((c, i) => (
                <path
                  key={i}
                  d={
                    c.points
                      .map((p, k) => `${k ? "L" : "M"} ${p[0]} ${p[1]}`)
                      .join(" ") + " Z"
                  }
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={0.08}
                  strokeLinejoin="round"
                />
              ))}
        </svg>
      ) : null}
    </span>
  );
}

// One library row: thumbnail, name, the notation forms the preset carries
// and detail notes. Deriving a row's forms parses its Gauss code and may run
// the braid-to-Gauss bridge — milliseconds each — so they are computed once
// the row scrolls near the viewport, like its thumbnail, and cached from
// then on. Until then the row shows its stored code as a single line.
function PresetRow({ preset, current, onPreset, color, quandle, roundness }) {
  const host = useRef(null);
  const [nearby, setNearby] = useState(false);
  const [forms, setForms] = useState(() => cachedPresetNotations(preset));
  useEffect(() => {
    const el = host.current;
    if (!el || nearby) return undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) setNearby(true);
      },
      { rootMargin: "300px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [nearby]);
  useEffect(() => {
    if (nearby) setForms(presetNotations(preset));
  }, [nearby, preset]);

  const items = forms ? NOTATIONS.filter((n) => forms[n]) : [];
  return (
    <button
      type="button"
      ref={host}
      className={`preset ${current === preset.name ? "current" : ""}`}
      onClick={() => onPreset(preset)}
    >
      <Thumb
        preset={preset}
        color={color}
        quandleId={quandle}
        roundness={roundness}
      />
      <span className="preset-content">
        <span className="preset-name">
          {preset.name}
          {preset.notation ? (
            <span className="preset-notation">{preset.notation}</span>
          ) : null}
        </span>
        {items.length ? (
          <span className="preset-notations">
            {items.map((n) => (
              <span key={n} className="preset-notation-item" title={forms[n]}>
                <span className="preset-notation-label">
                  {NOTATION_LABELS[n]}
                </span>
                {forms[n]}
              </span>
            ))}
          </span>
        ) : (
          <span className="preset-formula">
            {preset.gauss
              ? `G = ${preset.gauss}`
              : `β = ${preset.braid || "(empty)"}`}
          </span>
        )}
        {preset.note ? (
          <span className="preset-note">{preset.note}</span>
        ) : null}
        {preset.details?.map((d, k) => (
          <span key={k} className="preset-detail">
            {d}
          </span>
        ))}
      </span>
    </button>
  );
}

export default function Presets({
  open,
  current,
  onPreset,
  onClose,
  color,
  quandle,
  roundness,
}) {
  const [query, setQuery] = useState("");
  const tableGroups = useMemo(
    () =>
      new Set(
        presets
          .filter((p) => p.katlas || p.torus || p.link)
          .map((p) => p.group),
      ),
    [],
  );
  // The tables start folded — 1706 thumbnails would dwarf the curated picks —
  // while a search always reveals its matches.
  const [folded, setFolded] = useState(() => new Set(tableGroups));
  const filtered = presets.filter((p) =>
    `${p.name} ${p.notation} ${p.braid} ${p.gauss ?? ""} ${p.id ?? ""} ${
      p.conway ?? ""
    } ${p.note}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const groups = [...new Set(filtered.map((p) => p.group))];
  const isFolded = (group) => !query && folded.has(group);
  const toggle = (group) =>
    setFolded((prev) => {
      const next = new Set(prev);
      if (next.has(group)) next.delete(group);
      else next.add(group);
      return next;
    });

  if (!open) return null;
  let katlasNoteShown = false;
  let torusNoteShown = false;
  let linkNoteShown = false;
  return (
    <>
      <div className="presets-overlay" onClick={onClose} />
      <section className="presets">
        <div className="presets-modal">
          <header className="presets-header">
            <div className="presets-search">
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search knots, links, braid words, Gauss codes…"
                spellCheck={false}
              />
              <span className="presets-search-icon">{searchIcon}</span>
            </div>
            <div className="presets-actions">
              <button
                type="button"
                className="presets-action"
                onClick={onClose}
                title="Close"
              >
                {closeIcon}
              </button>
            </div>
          </header>
          <div className="presets-list">
            {groups.map((group) => {
              const members = filtered.filter((p) => p.group === group);
              const foldedGroup = isFolded(group);
              // Table links sit in their own subsection below the knots of
              // the same crossing-number section.
              const knots = members.filter((p) => !p.link);
              const links = members.filter((p) => p.link);
              const count =
                knots.length && links.length
                  ? `${knots.length} + ${links.length}`
                  : `${members.length}`;
              let note = null;
              if (
                !foldedGroup &&
                !katlasNoteShown &&
                knots.some((p) => p.katlas)
              ) {
                katlasNoteShown = true;
                note = <p className="presets-source-note">{katlasNote}</p>;
              }
              let torusNoteEl = null;
              if (
                !foldedGroup &&
                !torusNoteShown &&
                knots.some((p) => p.torus)
              ) {
                torusNoteShown = true;
                torusNoteEl = (
                  <p className="presets-source-note">{torusNote}</p>
                );
              }
              let linkNote = null;
              if (!foldedGroup && links.length && !linkNoteShown) {
                linkNoteShown = true;
                linkNote = (
                  <p className="presets-source-note">{thistlethwaiteNote}</p>
                );
              }
              return (
                <div key={group}>
                  <button
                    type="button"
                    className="presets-group"
                    aria-expanded={!foldedGroup}
                    onClick={() => toggle(group)}
                  >
                    <span className="presets-group-arrow">
                      {foldedGroup ? "▸" : "▾"}
                    </span>
                    {group}
                    <span className="presets-count">{count}</span>
                  </button>
                  {note}
                  {torusNoteEl}
                  {foldedGroup ? null : (
                    <>
                      {knots.map((preset) => (
                        <PresetRow
                          key={preset.id ?? preset.name}
                          preset={preset}
                          current={current}
                          onPreset={onPreset}
                          color={color}
                          quandle={quandle}
                          roundness={roundness}
                        />
                      ))}
                      {links.length ? (
                        <>
                          <div className="presets-subsection">
                            Links
                            <span className="presets-count">
                              {links.length}
                            </span>
                          </div>
                          {linkNote}
                          {links.map((preset) => (
                            <PresetRow
                              key={preset.id ?? preset.name}
                              preset={preset}
                              current={current}
                              onPreset={onPreset}
                              color={color}
                              quandle={quandle}
                              roundness={roundness}
                            />
                          ))}
                        </>
                      ) : null}
                    </>
                  )}
                </div>
              );
            })}
            {!filtered.length ? (
              <div className="presets-empty">No matching knots or links.</div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
