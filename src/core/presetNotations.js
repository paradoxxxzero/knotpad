// Every notation form a library preset carries, beyond the two codes it
// stores: the PD and DT serializations of its Gauss components, a Conway
// form, and — for the braid-only curated presets — a Gauss code from the
// verified braid-to-Gauss bridge. Nothing is guessed: the bridges check the
// derived closure's determinant and quandle coloring counts themselves, and
// a form that cannot be derived or verified is simply absent.
//
// Cost shapes the API. Parsing a stored Gauss code runs the planar rotation
// search and the bridge runs a layout search per candidate — milliseconds
// each, far too much for the ~1700 presets up front — so results are cached
// per preset object and the library UI derives a row's forms only once it
// has scrolled near the viewport, like its thumbnail.
//
// Links keep to their codes: the Thistlethwaite table gives them no braid
// word and deriving one per link would cost a layout each; DT codes do not
// describe links at all, so compsToDT reports none.

import { parseGauss, TABLE_MAX_CROSSINGS } from "./gauss.js";
import { parseBraid } from "./notation.js";
import { compsToPD, compsToDT, tokensToConway } from "./convert.js";
import { braidToGauss } from "./gaussToBraid.js";

const cache = new WeakMap();

function derive(preset) {
  const forms = {};
  let comps = null;
  let tokens = null;

  if (preset.gauss) {
    const parsed = parseGauss(preset.gauss, {
      maxCrossings: TABLE_MAX_CROSSINGS,
    });
    if (parsed.state === "ok") {
      comps = parsed.tokens;
      forms.gauss = preset.gauss;
    }
  }
  if (preset.braid) {
    const parsed = parseBraid(preset.braid);
    if (parsed.state === "ok") {
      tokens = parsed.tokens;
      forms.braid = preset.braid;
    }
  }
  // Braid-only presets: the verified bridge supplies the Gauss code, and
  // with it the PD and DT serializations. A word the bridge cannot verify
  // (e.g. a stabilized trefoil) keeps just the forms it already has.
  if (!comps && tokens && !preset.link) {
    const bridged = braidToGauss(tokens);
    if (bridged) {
      comps = bridged.comps;
      forms.gauss = bridged.text;
    }
  }
  if (comps) {
    const pd = compsToPD(comps);
    if (pd) forms.pd = pd;
    const dt = compsToDT(comps);
    if (dt) forms.dt = dt;
  }
  // The Katlas table quotes Conway notation directly; elsewhere the
  // torus-knot rule and the rational-knot lookup supply it from the word.
  const conway = preset.conway || (tokens ? tokensToConway(tokens) : null);
  if (conway) forms.conway = conway;
  return forms;
}

/**
 * Every notation form available for a preset, derived once and cached.
 * @param {object} preset a library preset
 * @returns {Object<string,string>} notation key → text; a missing key is a
 *   form that could not be derived or verified
 */
export function presetNotations(preset) {
  let forms = cache.get(preset);
  if (!forms) {
    forms = derive(preset);
    cache.set(preset, forms);
  }
  return forms;
}

/** Cached forms without deriving anything; null when not yet derived. */
export function cachedPresetNotations(preset) {
  return cache.get(preset) ?? null;
}
