import { useEffect, useRef, useState } from "react";
import { arcLengths } from "../core/geometry.js";
import {
  DRAW_SUB,
  closingBridge,
  diagramFromDrawing,
  displayCurve,
} from "../core/draw.js";
import { closeIcon, expandIcon, drawIcon } from "./icons.jsx";

function fitViewBox(diagram) {
  const points = diagram?.components?.flatMap((c) => c.points) ?? [];
  if (!points.length) return [-2, -2, 4, 4];
  const xs = points.map((p) => p[0]);
  const ys = points.map((p) => p[1]);
  const minX = Math.min(...xs);
  const maxX = Math.max(...xs);
  const minY = Math.min(...ys);
  const maxY = Math.max(...ys);
  const pad = Math.max(0.6, (maxX - minX) * 0.08);
  return [minX - pad, minY - pad, maxX - minX + pad * 2, maxY - minY + pad * 2];
}

const fmt = (p) => `${p[0].toFixed(4)} ${p[1].toFixed(4)}`;

/** Smooth Catmull-Rom -> cubic Bézier path. */
const pathFor = (points, closed = true) => {
  const n = points.length;
  if (n < 2) return "";
  let d = `M ${fmt(points[0])}`;
  const segments = closed ? n : n - 1;
  for (let i = 0; i < segments; i++) {
    const p1 = points[i % n];
    const p2 = points[(i + 1) % n];
    const p0 = closed ? points[(i - 1 + n) % n] : points[Math.max(0, i - 1)];
    const p3 = closed ? points[(i + 2) % n] : points[Math.min(n - 1, i + 2)];
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${fmt(c1)} ${fmt(c2)} ${fmt(p2)}`;
  }
  return closed ? `${d} Z` : d;
};

export default function DiagramPanel({
  diagram,
  mode,
  expanded,
  onMode,
  onExpand,
  onHide,
  onDraw,
  onFlip,
}) {
  const svgRef = useRef(null);
  const [drawing, setDrawing] = useState(null);
  const drawingRef = useRef(null);
  const [editPoints, setEditPoints] = useState(null);
  const editRef = useRef(null);
  const dragIndex = useRef(null);

  useEffect(() => {
    const points = diagram.components[0]?.points?.map((p) => [...p]) ?? null;
    setEditPoints(points);
    editRef.current = points;
  }, [diagram, mode]);

  const viewBox = fitViewBox(diagram);
  const stroke = Math.max(viewBox[2], viewBox[3]) * 0.016;
  const gap = stroke * 3.4;

  const toSvg = (e) => {
    const svg = svgRef.current;
    if (!svg) return [0, 0];
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const ctm = svg.getScreenCTM();
    if (!ctm) return [0, 0];
    const local = pt.matrixTransform(ctm.inverse());
    return [local.x, local.y];
  };

  const onPointerDown = (e) => {
    if (e.button !== 0) return;
    const p = toSvg(e);
    if (mode === "draw") {
      // Capture only where a drag follows: capturing in view mode would
      // retarget the click away from the crossing hit circles.
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* synthetic events */
      }
      drawingRef.current = [p];
      setDrawing([p]);
      return;
    }
    if (mode === "edit" && editPoints) {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        /* synthetic events */
      }
      let best = -1;
      let bestD = stroke * 5;
      editPoints.forEach((pt, i) => {
        const d = Math.hypot(pt[0] - p[0], pt[1] - p[1]);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      });
      dragIndex.current = best;
    }
  };

  const onPointerMove = (e) => {
    const p = toSvg(e);
    if (mode === "draw" && drawingRef.current) {
      const current = drawingRef.current;
      const last = current.at(-1);
      if (Math.hypot(p[0] - last[0], p[1] - last[1]) > stroke * 1.2) {
        const next = [...current, p];
        drawingRef.current = next;
        setDrawing(next);
      }
    } else if (mode === "edit" && dragIndex.current >= 0 && editRef.current) {
      const next = editRef.current.map((pt, i) =>
        i === dragIndex.current ? p : pt,
      );
      editRef.current = next;
      setEditPoints(next);
    }
  };

  const onPointerUp = (e) => {
    try {
      if (e.currentTarget.hasPointerCapture(e.pointerId)) {
        e.currentTarget.releasePointerCapture(e.pointerId);
      }
    } catch {
      /* synthetic events */
    }
    if (mode === "draw" && drawingRef.current) {
      const drawn = drawingRef.current;
      if (drawn.length >= 6) {
        onDraw(
          diagramFromDrawing(drawn, diagram.source === "draw" ? diagram : null),
        );
      } else {
        // A click without dragging flips the crossing under the pointer.
        const [px, py] = drawn[0];
        const hit = diagram.crossings.findIndex(
          (c) => Math.hypot(c.x - px, c.y - py) < stroke * 3.2,
        );
        if (hit >= 0) onFlip(hit);
      }
      drawingRef.current = null;
      setDrawing(null);
    } else if (mode === "edit" && dragIndex.current >= 0 && editRef.current) {
      // The curve is already closed (possibly with a bridge): rebuild
      // crossings as drawn, without adding another closing bridge.
      onDraw(diagramFromDrawing(editRef.current, diagram, { close: false }));
      dragIndex.current = null;
    }
  };

  const SUB = DRAW_SUB;
  const smoothComponents = diagram.components.map(
    (c) => c.display ?? displayCurve(c.points),
  );
  const arcsByComp = smoothComponents.map((p) => arcLengths(p, true));
  const oldArcs = diagram.components.map((c) => arcLengths(c.points, true));
  const gapHalf = Math.max(
    0.06,
    Math.min(0.24, arcsByComp[0].at(-1) / (diagram.crossingsCount * 6 + 6)),
  );

  // Gap positions must live in the same space as the rendered curve. Drawings
  // detect crossings on their display curve, so their arcs are used directly.
  // Braid endpoints refer to the component polyline: remap the sample index
  // onto the densified smooth curve (legacy drawings only get the scaled arc).
  const mappedArc = (endpoint, ci) => {
    if (endpoint.comp !== ci) return null;
    if (diagram.components[ci].display) return endpoint.arc;
    if (diagram.source !== "draw" && endpoint.pointIndex !== undefined) {
      return arcsByComp[ci][endpoint.pointIndex * SUB] ?? endpoint.arc;
    }
    const oldTotal = oldArcs[ci].at(-1) || 1;
    return (endpoint.arc / oldTotal) * arcsByComp[ci].at(-1);
  };

  const visibleRuns = (ci) => {
    const points = smoothComponents[ci];
    const arcs = arcsByComp[ci];
    const total = arcs.at(-1);
    const under = diagram.crossings
      .map((c) => mappedArc(c.under, ci))
      .filter((a) => a !== null);
    const hidden = points.map((_, i) =>
      under.some((u) => {
        const d = Math.abs(arcs[i] - u);
        return Math.min(d, total - d) < gapHalf;
      }),
    );
    const n = hidden.length;
    if (!hidden.some(Boolean)) return [pathFor(points)];
    const starts = [];
    for (let i = 0; i < n; i++) {
      if (!hidden[i] && hidden[(i - 1 + n) % n]) starts.push(i);
    }
    return starts
      .map((start) => {
        const run = [];
        let i = start;
        while (!hidden[i] && run.length <= n) {
          run.push(points[i]);
          i = (i + 1) % n;
        }
        return run.length >= 2 ? pathFor(run, false) : "";
      })
      .filter(Boolean);
  };

  // Ghost of the automatic closure while tracing: the dashed bridge shows
  // how the stroke will join back onto its start.
  const closingPreview = (pts) => {
    const bridge = closingBridge(pts);
    if (!bridge) return null;
    const path = [pts.at(-1), ...bridge, pts[0]];
    return (
      <polyline
        points={path.map((p) => p.join(",")).join(" ")}
        fill="none"
        stroke="rgba(80,200,255,0.4)"
        strokeWidth={stroke}
        strokeDasharray={`${stroke * 2.4} ${stroke * 2}`}
        pointerEvents="none"
      />
    );
  };

  return (
    <section
      className={`diagram-panel ${expanded ? "expanded" : ""} mode-${mode}`}
    >
      <header className="diagram-header">
        <span className="diagram-title">{diagram.name}</span>
        <span className="diagram-spacer" />
        {["view", "draw", "edit"].map((m) => (
          <button
            key={m}
            type="button"
            className={`button small ${mode === m ? "active" : ""}`}
            onClick={() => onMode(m)}
            title={
              m === "view"
                ? "View crossings"
                : m === "draw"
                  ? "Draw a new knot"
                  : "Drag points to edit"
            }
          >
            {m === "view" ? "◉" : m === "draw" ? drawIcon : "✥"}
          </button>
        ))}
        <button
          type="button"
          className="button small"
          onClick={onExpand}
          title="Expand / shrink"
        >
          {expandIcon}
        </button>
        <button
          type="button"
          className="button small"
          onClick={onHide}
          title="Hide diagram"
        >
          {closeIcon}
        </button>
      </header>
      <div className="diagram-hint">
        {mode === "view"
          ? "Click a crossing to flip it over / under."
          : mode === "draw"
            ? "Drag to trace a closed curve — it closes itself along its own direction. Release to lift it into 3D."
            : "Drag a point, then release to rebuild crossings."}
      </div>
      <svg
        ref={svgRef}
        className="diagram-svg"
        viewBox={viewBox.join(" ")}
        preserveAspectRatio="xMidYMid meet"
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
      >
        <rect
          x={viewBox[0]}
          y={viewBox[1]}
          width={viewBox[2]}
          height={viewBox[3]}
          fill="transparent"
        />
        {diagram.components.flatMap((_, i) =>
          visibleRuns(i).map((d, k) => (
            <path
              key={`${i}-${k}`}
              d={d}
              fill="none"
              stroke="rgba(255,255,255,0.94)"
              strokeWidth={stroke}
              strokeLinejoin="round"
              strokeLinecap="round"
              pointerEvents="none"
            />
          )),
        )}
        {mode !== "edit"
          ? diagram.crossings.map((c, i) => (
              <circle
                key={`hit-${i}`}
                cx={c.x}
                cy={c.y}
                r={stroke * 3.2}
                fill="transparent"
                style={{ cursor: "pointer" }}
                onClick={() => onFlip(i)}
              >
                <title>Click to flip over / under</title>
              </circle>
            ))
          : null}
        {mode === "edit" && editPoints
          ? editPoints.map((p, i) => (
              <circle
                key={`pt-${i}`}
                cx={p[0]}
                cy={p[1]}
                r={stroke * 1.6}
                fill="rgba(80,180,255,0.7)"
                pointerEvents="none"
              />
            ))
          : null}
        {drawing ? (
          <>
            <polyline
              points={drawing.map((p) => p.join(",")).join(" ")}
              fill="none"
              stroke="rgba(80,200,255,0.9)"
              strokeWidth={stroke}
              pointerEvents="none"
            />
            {closingPreview(drawing)}
          </>
        ) : null}
      </svg>
    </section>
  );
}
