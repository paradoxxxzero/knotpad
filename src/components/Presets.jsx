import { useMemo, useState } from "react";
import { presets } from "../core/library.js";
import { parseBraid } from "../core/notation.js";
import { braidToDiagram } from "../core/braid.js";
import { closeIcon, searchIcon } from "./icons.jsx";

function Thumb({ braid }) {
  const diagram = useMemo(() => {
    const parsed = parseBraid(braid);
    return braidToDiagram(parsed.tokens, "thumb");
  }, [braid]);
  const points = diagram.components.flatMap((c) => c.points);
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const minX = Math.min(...xs) - 0.4;
  const maxX = Math.max(...xs) + 0.4;
  const minY = Math.min(...ys) - 0.4;
  const maxY = Math.max(...ys) + 0.4;
  return (
    <svg
      viewBox={`${minX} ${minY} ${maxX - minX} ${maxY - minY}`}
      preserveAspectRatio="xMidYMid meet"
    >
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
  );
}

export default function Presets({ open, current, onPreset, onClose }) {
  const [query, setQuery] = useState("");
  const filtered = presets.filter((p) =>
    `${p.name} ${p.notation} ${p.braid} ${p.note}`
      .toLowerCase()
      .includes(query.toLowerCase()),
  );
  const groups = [...new Set(filtered.map((p) => p.group))];

  if (!open) return null;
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
                placeholder="Search knots, braid words…"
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
            {groups.map((group) => (
              <div key={group}>
                <h2>{group}</h2>
                {filtered
                  .filter((p) => p.group === group)
                  .map((preset, i) => (
                    <button
                      type="button"
                      key={`${group}-${i}`}
                      className={`preset ${current === preset.name ? "current" : ""}`}
                      onClick={() => onPreset(preset)}
                    >
                      <span className="preset-thumb">
                        <Thumb braid={preset.braid} />
                      </span>
                      <span className="preset-content">
                        <span className="preset-name">
                          {preset.name}{" "}
                          <span className="preset-notation">
                            {preset.notation}
                          </span>
                        </span>
                        <span className="preset-formula">
                          β = {preset.braid || "(empty)"}
                        </span>
                        <span className="preset-note">{preset.note}</span>
                        {preset.details?.map((d, k) => (
                          <span key={k} className="preset-detail">
                            {d}
                          </span>
                        ))}
                      </span>
                    </button>
                  ))}
              </div>
            ))}
            {!filtered.length ? (
              <div className="presets-empty">No matching braid words.</div>
            ) : null}
          </div>
        </div>
      </section>
    </>
  );
}
