// Arc decomposition of an oriented diagram.
//
// Arcs are the strands of a diagram between consecutive under-passes along
// each component: a component visited u times from under is cut into u arcs
// (a component with no under-pass at all is a single arc), so a knot diagram
// with c crossings has exactly c arcs. Every crossing names the over arc and
// the incoming/outgoing under arcs that the quandle relation z = x * y reads
// (see core/quandle.js).
//
// The decomposition is purely combinatorial: the component order is the
// orientation, visit order along it is pointIndex order, and the arc-length
// positions come from the crossings' own endpoint.arc values — the same
// numbers knotColor.js maps resampled curve points with. Gauss, braid and
// drawn diagrams all fill these fields, so one decomposition serves every
// source.

/**
 * @param {object} diagram components (+ optional display curves) and crossings
 * @returns {{arcs: {comp: number, start: number, end: number}[],
 *   crossings: {over: number, in: number, out: number}[]}|null}
 *   Arcs are listed per component in orientation order; arc j of a component
 *   runs from its j-th under visit to its (j+1)-th (start/end name the
 *   crossings holding those visits, -1 for an arc with no under-pass).
 *   crossings name, per crossing, the id of the over arc and of the incoming
 *   and outgoing under arcs. null when the diagram is degenerate: missing or
 *   out-of-range endpoints, or two visits of one component at the same point.
 */
export function diagramArcs(diagram) {
  const comps = Array.isArray(diagram.components) ? diagram.components : [];
  const crossings = Array.isArray(diagram.crossings) ? diagram.crossings : [];
  const events = comps.map(() => []);
  for (let i = 0; i < crossings.length; i++) {
    const c = crossings[i];
    for (const [ep, over] of [
      [c.over, true],
      [c.under, false],
    ]) {
      if (
        !ep ||
        !Number.isInteger(ep.comp) ||
        ep.comp < 0 ||
        ep.comp >= comps.length ||
        !Number.isInteger(ep.pointIndex)
      )
        return null;
      events[ep.comp].push({ at: ep.pointIndex, over, cross: i });
    }
  }

  const arcs = [];
  const perComp = comps.map(() => []);
  for (let ci = 0; ci < comps.length; ci++) {
    const unders = events[ci]
      .filter((e) => !e.over)
      .sort((a, b) => a.at - b.at);
    // A component cut at a single under visit has one arc; the cyclic
    // comparison below only means something with two or more cuts.
    for (let k = 0; k < unders.length; k++)
      if (
        unders.length > 1 &&
        unders[k].at === unders[(k + 1) % unders.length].at
      )
        return null;
    if (!unders.length) {
      perComp[ci].push(arcs.length);
      arcs.push({ comp: ci, start: -1, end: -1 });
      continue;
    }
    for (let j = 0; j < unders.length; j++) {
      perComp[ci].push(arcs.length);
      arcs.push({
        comp: ci,
        start: unders[j].cross,
        end: unders[(j + 1) % unders.length].cross,
      });
    }
  }

  // Walk each component in orientation order. The arc changes at every under
  // visit: arc j starts at the j-th under visit, so an under visit is the end
  // of arc j-1 and the start of arc j, while an over visit inherits the arc
  // it lies between. Events before the first under visit lie in the last arc.
  const out = crossings.map(() => null);
  for (let ci = 0; ci < comps.length; ci++) {
    const list = events[ci].sort((a, b) => a.at - b.at);
    const unders = list.filter((e) => !e.over);
    const m = unders.length;
    if (!m) {
      for (const e of list)
        out[e.cross] = { ...out[e.cross], over: perComp[ci][0] };
      continue;
    }
    let cur = m === 1 ? 0 : m - 1;
    for (const e of list) {
      if (e.over) {
        out[e.cross] = { ...out[e.cross], over: perComp[ci][cur] };
        continue;
      }
      let k = 0;
      while (unders[k].at !== e.at) k++;
      out[e.cross] = {
        ...out[e.cross],
        in: perComp[ci][(k - 1 + m) % m],
        out: perComp[ci][k],
      };
      if (m > 1) cur = k;
    }
  }
  for (const roles of out)
    if (!roles || roles.over === undefined || roles.in === undefined)
      return null;
  return { arcs, crossings: out };
}
