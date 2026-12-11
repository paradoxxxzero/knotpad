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
import { closeIcon, searchIcon } from "./icons.jsx";

// Thumbnails are reconstructed once per session and kept here: reopening
// the library or collapsing a group never pays for the layout search again.
const thumbCache = new Map();

function buildThumbDiagram(preset) {
  const key = preset.id ?? preset.braid;
  if (thumbCache.has(key)) return thumbCache.get(key);
  let diagram = null;
  if (preset.gauss) {
    try {
      const parsed = parseGauss(preset.gauss, {
        maxCrossings: TABLE_MAX_CROSSINGS,
      });
      if (parsed.state === "ok")
        diagram = gaussToDiagram(parsed.tokens, "thumb");
    } catch {
      diagram = null;
    }
  }
  if (!diagram) {
    try {
      // The empty word is the unknot: a plain circle.
      const parsed = parseBraid(preset.braid);
      diagram = braidToDiagram(parsed.tokens, "thumb");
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
function Thumb({ preset }) {
  const host = useRef(null);
  const [diagram, setDiagram] = useState(
    () => thumbCache.get(preset.id ?? preset.braid) ?? null,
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
    if (nearby) setDiagram(buildThumbDiagram(preset));
  }, [nearby, preset]);
  return (
    <span className="preset-thumb" ref={host}>
      {diagram ? (
        <svg viewBox={viewBoxOf(diagram)} preserveAspectRatio="xMidYMid meet">
          {diagram.components.map((c, i) => (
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

// One library row: thumbnail, name, formula line and detail notes.
function PresetRow({ preset, current, onPreset }) {
  return (
    <button
      type="button"
      className={`preset ${current === preset.name ? "current" : ""}`}
      onClick={() => onPreset(preset)}
    >
      <Thumb preset={preset} />
      <span className="preset-content">
        <span className="preset-name">
          {preset.name}
          {preset.notation ? (
            <span className="preset-notation">{preset.notation}</span>
          ) : null}
        </span>
        <span className="preset-formula">
          {preset.gauss
            ? `G = ${preset.gauss}`
            : `β = ${preset.braid || "(empty)"}`}
        </span>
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

export default function Presets({ open, current, onPreset, onClose }) {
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
    `${p.name} ${p.notation} ${p.braid} ${p.gauss ?? ""} ${p.id ?? ""} ${p.note}`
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
