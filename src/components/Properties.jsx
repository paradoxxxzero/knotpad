import { useMemo } from "react";
import { presets } from "../core/library.js";
import { diagramStats } from "../core/invariants.js";
import { quandleColoringStats } from "../core/quandle.js";
import { parseBraid, tokensToText } from "../core/notation.js";
import { closeIcon } from "./icons.jsx";

// Canonical form of a braid word, so user input matches presets regardless
// of formatting (unicode σ, exponent forms, spacing).
const normalizeWord = (text) => {
  try {
    const parsed = parseBraid(text);
    return parsed.state === "ok" ? tokensToText(parsed.tokens) : null;
  } catch {
    return null;
  }
};

function Stat({ label, value }) {
  return (
    <div className="props-stat">
      <span className="props-stat-label">{label}</span>
      <span className="props-stat-value">{value ?? "—"}</span>
    </div>
  );
}

export default function Properties({ open, knot, braidText, source, onClose }) {
  const stats = useMemo(() => {
    if (!open) return null;
    try {
      return diagramStats(knot);
    } catch {
      return { failed: true };
    }
  }, [open, knot]);
  const quandleStats = useMemo(() => {
    if (!open) return null;
    try {
      return quandleColoringStats(knot);
    } catch {
      return null;
    }
  }, [open, knot]);
  const match = useMemo(() => {
    if (!open || source === "draw") return null;
    if (source === "gauss") {
      // Gauss presets match on the code itself; an edited code matches
      // nothing.
      const text = braidText.trim();
      return presets.find((p) => p.gauss && p.gauss === text) ?? null;
    }
    const norm = normalizeWord(braidText);
    if (norm === null) return null;
    return presets.find((p) => normalizeWord(p.braid) === norm) ?? null;
  }, [open, braidText, source]);

  if (!open) return null;
  if (stats.failed) {
    return (
      <>
        <div className="presets-overlay" onClick={onClose} />
        <section className="presets props">
          <div className="presets-modal">
            <header className="presets-header props-header">
              <h1 className="props-title">Knot properties</h1>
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
            <div className="presets-list props-body">
              <p className="props-hint">
                This diagram is too degenerate to analyse — add a few more
                points or crossings.
              </p>
            </div>
          </div>
        </section>
      </>
    );
  }
  const linkCount = stats.components > 1;

  return (
    <>
      <div className="presets-overlay" onClick={onClose} />
      <section className="presets props">
        <div className="presets-modal">
          <header className="presets-header props-header">
            <h1 className="props-title">Knot properties</h1>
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
          <div className="presets-list props-body">
            <div className="props-section">
              <h2>Diagram — computed live</h2>
              <p className="props-name">
                {knot.name}
                {match && match.name !== knot.name
                  ? ` · library entry: ${match.name}`
                  : ""}
              </p>
              <div className="props-grid">
                <Stat label="Components" value={stats.components} />
                <Stat label="Crossings" value={stats.crossings} />
                <Stat label="Writhe" value={stats.writhe} />
                <Stat label="Determinant" value={stats.determinant} />
                <Stat label="Seifert circles" value={stats.seifertCircles} />
                <Stat label="Genus (Seifert surface)" value={stats.genus} />
              </div>
              {linkCount ? (
                <div className="props-linking">
                  <span className="props-stat-label">Linking numbers</span>
                  <table>
                    <tbody>
                      {stats.linkings.map((row, a) => (
                        <tr key={a}>
                          {row.map((v, b) => (
                            <td key={b}>
                              {a === b ? "·" : v === null ? "?" : v}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              ) : null}
              {stats.notes.length ? (
                <ul className="props-notes">
                  {stats.notes.map((n, i) => (
                    <li key={i}>{n}</li>
                  ))}
                </ul>
              ) : null}
            </div>
            {quandleStats ? (
              <div className="props-section">
                <h2>Quandle colorings</h2>
                <div className="props-grid">
                  {quandleStats.map((s) => (
                    <Stat
                      key={s.quandle.id}
                      label={s.quandle.name}
                      value={
                        s.total === null
                          ? "—"
                          : `${s.total} · ${s.nonConstant} non-constant`
                      }
                    />
                  ))}
                </div>
                {quandleStats.some((s) => s.note) ? (
                  <ul className="props-notes">
                    <li>
                      {quandleStats
                        .filter((s) => s.note)
                        .map((s) => s.quandle.name)
                        .join(", ")}
                      : too many colorings to enumerate within the search
                      budget.
                    </li>
                  </ul>
                ) : null}
                <p className="props-hint">
                  Colorings of the diagram's arcs by each quandle listed: at
                  every crossing the outgoing under arc is the incoming one
                  multiplied by the over arc. The count is a knot invariant;
                  constant colorings — one per quandle element — always exist.
                  When no built-in quandle colors the diagram, the smallest
                  dihedral quandle its determinant admits is listed as well.
                </p>
              </div>
            ) : null}
            {match ? (
              <div className="props-section">
                <h2>Library notes</h2>
                {match.note ? (
                  <p className="preset-note props-note">{match.note}</p>
                ) : null}
                {match.details?.map((d, i) => (
                  <p key={i} className="props-detail">
                    {d}
                  </p>
                ))}
              </div>
            ) : (
              <div className="props-section">
                <p className="props-hint">
                  Invariants are computed from the planar diagram geometry.
                  Determinant needs an alternating diagram; determinant and
                  genus describe one-component diagrams — links report linking
                  numbers instead.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
