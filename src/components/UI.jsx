import { useEffect, useState } from "react";
import Boolean from "./Boolean.jsx";
import BraidInput from "./BraidInput.jsx";
import DiagramPanel from "./DiagramPanel.jsx";
import NumberControl from "./Number.jsx";
import Presets from "./Presets.jsx";
import Properties from "./Properties.jsx";
import Select from "./Select.jsx";
import { presets } from "../core/library.js";
import { COLOR_BY_OPTIONS } from "../core/knotColor.js";
import { quandleOptions } from "../core/quandle.js";
import { ambiances, ambianceNames } from "../gl/ambiances.js";
import {
  contrastIcon,
  diagramIcon,
  eyeIcon,
  noContrastIcon,
  playIcon,
  presetsIcon,
  resetIcon,
  stopIcon,
} from "./icons.jsx";

const DENSITIES = ["simple", "advanced", "full", "empty"];
const COLORS = [
  [0.35, 0.72, 1.0],
  [0.75, 0.45, 1.0],
  [0.35, 0.95, 0.7],
  [1.0, 0.62, 0.35],
];
const SHADING_MODES = [
  "ads",
  "gouraud",
  "unlit",
  "normal",
  "cel",
  "glass",
  "pbr",
];
const PROJECTIONS = ["perspective", "orthographic"];
// Which lighting uniforms each shader branch actually reads (see
// src/gl/shaders.js); controls for the rest are hidden instead of shown
// dead. ADS feeds its PBR-style specular term, so every knob applies, and
// cel shares that path with a stepped light. PBR replaces the Blinn-Phong
// highlight with GGX, where roughness — not shininess — sets the lobe.
const LIGHTING_USE = {
  ads: ["ambient", "specular", "shininess", "metalness", "roughness"],
  cel: ["ambient", "specular", "shininess", "metalness", "roughness"],
  gouraud: ["ambient"],
  unlit: [],
  normal: [],
  glass: ["specular", "shininess"],
  pbr: ["ambient", "specular", "metalness", "roughness"],
};

export default function UI({
  braidText,
  parse,
  knot,
  source,
  wordStale,
  inputMode,
  options,
  setOption,
  onBraidChange,
  onToggleNotation,
  onToBraid,
  onToGauss,
  braidNote,
  onPreset,
  onDraw,
  onFlip,
  onAmbiance,
  cameraRef,
}) {
  const {
    density,
    readable,
    spin,
    showDiagram,
    expanded,
    mode,
    height,
    radius,
    // Defaults for sessions HMR-updated before these options existed: the
    // state object then lacks the keys, and the fields must not read NaN.
    roundness = 1.5,
    liftSharp = 0.5,
    smooth = 0,
    color,
    showPresets,
  } = options;
  const detailed = density === "advanced" || density === "full";
  // Density grades the UI by importance: simple drops the clusters,
  // advanced keeps the controls that decide what you are looking at
  // (color, ambiance, shading, projection, geometry, toggles), full
  // adds the tuning parameters on top, empty hides everything but the
  // eye button.
  const tuning = density === "full";
  const visible = density !== "empty";
  const diagramVisible = showDiagram && visible;
  // Dependent controls follow the options that decide whether they do
  // anything: lighting knobs track the shading mode's shader, the wave
  // knobs only shape a moving string, and the bloom knobs (Exposure
  // included — the renderer only feeds it in the bloom composite pass)
  // need bloom on. The lighting sliders and bloom knobs are tuning, so
  // they wait for full density. Hidden values stay in the options, so
  // switching back restores them.
  const lighting = LIGHTING_USE[options.shading] ?? LIGHTING_USE.ads;
  const usesLight = (key) => tuning && lighting.includes(key);
  const animating = (options.liftAnim ?? 0) > 0;
  const [showProps, setShowProps] = useState(false);
  // Braided closures can fuse strands into fewer loops; say so when the
  // component count differs from the strand count.
  const knotComponents = knot.components?.length ?? 1;

  const cycleDensity = () =>
    setOption(
      "density",
      DENSITIES[(DENSITIES.indexOf(density) + 1) % DENSITIES.length],
    );

  const resetCamera = () => {
    const cam = cameraRef.current;
    if (!cam) return;
    cam.yaw = 1.0;
    cam.pitch = 0.25;
    cam.distance = 7.5;
    cam.fov = 48;
    cam.projection = "perspective";
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.tagName === "INPUT") return;
      if (e.key === "Escape") {
        setOption("showPresets", false);
        setShowProps(false);
      }
      if (e.ctrlKey && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
        e.preventDefault();
        const index = presets.findIndex((p) => p.name === knot.name);
        const next = Math.min(
          presets.length - 1,
          Math.max(
            0,
            (index < 0 ? 0 : index) + (e.key === "ArrowRight" ? 1 : -1),
          ),
        );
        onPreset(presets[next]);
      }
      if (e.key === "h") cycleDensity();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [knot.name, onPreset, setOption, density]);

  return (
    <>
      <Presets
        open={showPresets}
        current={knot.name}
        onPreset={onPreset}
        onClose={() => setOption("showPresets", false)}
        color={color}
        quandle={options.quandle ?? "auto"}
        roundness={roundness}
      />
      <Properties
        open={showProps}
        knot={knot}
        braidText={braidText}
        source={source}
        onClose={() => setShowProps(false)}
      />
      <main
        className={`ui ${readable ? "readable" : ""} ${diagramVisible ? "has-diagram" : ""}`}
      >
        <div className="ui-row ui-row-top">
          <aside className="controls">
            <div className="subcontrols">
              <button
                type="button"
                className="button"
                onClick={cycleDensity}
                title="UI density (H)"
              >
                {eyeIcon}
              </button>
              {visible ? (
                <button
                  type="button"
                  className="button"
                  onClick={() => setOption("spin", !spin)}
                  title={spin ? "Stop rotation" : "Auto-rotate"}
                >
                  {spin ? stopIcon : playIcon}
                </button>
              ) : null}
              {visible ? (
                <button
                  type="button"
                  className="button"
                  onClick={resetCamera}
                  title="Reset camera"
                >
                  {resetIcon}
                </button>
              ) : null}
              {visible ? (
                <button
                  type="button"
                  className={`button ${showDiagram ? "active" : ""}`}
                  onClick={() => setOption("showDiagram", !showDiagram)}
                  title="Toggle diagram panel"
                >
                  {diagramIcon}
                </button>
              ) : null}
              {detailed ? (
                <button
                  type="button"
                  className="button"
                  onClick={() => setOption("readable", !readable)}
                  title="Readable controls"
                >
                  {readable ? contrastIcon : noContrastIcon}
                </button>
              ) : null}
            </div>
          </aside>
          {visible ? (
            <BraidInput
              text={braidText}
              parse={parse}
              knot={knot}
              source={source}
              wordStale={wordStale}
              inputMode={inputMode}
              onChange={onBraidChange}
              onToggleNotation={onToggleNotation}
              onToBraid={onToBraid}
              onToGauss={onToGauss}
              braidNote={braidNote}
              onShowProps={() => setShowProps(true)}
            />
          ) : null}
        </div>

        <div className="ui-row ui-row-middle">
          <aside className="controls-full">
            {detailed ? (
              <>
                <div className="control-cluster">
                  <span className="cluster-label">VIEW</span>
                  <div className="swatches">
                    {COLORS.map((c, i) => (
                      <button
                        key={i}
                        type="button"
                        className={`swatch ${color.join(",") === c.join(",") ? "active" : ""}`}
                        style={{
                          background: `rgb(${c.map((v) => Math.round(v * 255)).join(",")})`,
                        }}
                        onClick={() => setOption("color", c)}
                        title="Tube color"
                      />
                    ))}
                  </div>
                </div>
                <div className="control-cluster">
                  <span className="cluster-label">RENDER</span>
                  <Select
                    label="Ambiance"
                    value={options.ambiance}
                    options={ambianceNames.map((n) => ({
                      value: n,
                      label: ambiances[n]?.label || n,
                    }))}
                    onChange={onAmbiance}
                  />
                  <Select
                    label="Shading"
                    value={options.shading}
                    options={SHADING_MODES}
                    onChange={(v) => setOption("shading", v)}
                  />
                  <Select
                    label="Color by"
                    value={options.colorBy ?? "quandle"}
                    options={COLOR_BY_OPTIONS}
                    onChange={(v) => setOption("colorBy", v)}
                  />
                  {options.colorBy === "quandle" ? (
                    <Select
                      label="Quandle"
                      value={options.quandle ?? "auto"}
                      options={quandleOptions()}
                      onChange={(v) => setOption("quandle", v)}
                    />
                  ) : null}
                  <Select
                    label="Projection"
                    value={options.projection}
                    options={PROJECTIONS}
                    onChange={(v) => setOption("projection", v)}
                  />
                  {tuning ? (
                    <>
                      <NumberControl
                        label="FOV"
                        value={options.fov}
                        step={1}
                        min={10}
                        max={120}
                        onChange={(v) => setOption("fov", v)}
                      />
                      <NumberControl
                        label="Supersampling"
                        value={options.supersampling}
                        step={0.5}
                        min={1}
                        max={3}
                        onChange={(v) => setOption("supersampling", v)}
                      />
                      <NumberControl
                        label="Detail"
                        value={options.detail ?? 48}
                        step={2}
                        min={6}
                        max={256}
                        onChange={(v) => setOption("detail", Math.round(v))}
                      />
                      <NumberControl
                        label="Lift Anim"
                        value={options.liftAnim || 0}
                        step={0.1}
                        min={0}
                        max={5}
                        onChange={(v) => setOption("liftAnim", v)}
                      />
                      {animating ? (
                        <>
                          <NumberControl
                            label="Wave Scale"
                            value={options.liftSpeed ?? 0.5}
                            step={0.05}
                            min={0}
                            max={3.5}
                            onChange={(v) => setOption("liftSpeed", v)}
                          />
                          <NumberControl
                            label="Lift Chaos"
                            value={options.liftChaos || 0.1}
                            step={0.05}
                            min={0}
                            max={1}
                            onChange={(v) => setOption("liftChaos", v)}
                          />
                        </>
                      ) : null}
                    </>
                  ) : null}
                </div>
              </>
            ) : null}
          </aside>
          {detailed ? (
            <aside className="controls-side">
              <div className="control-cluster">
                <span className="cluster-label">LIGHT</span>
                {usesLight("ambient") ? (
                  <NumberControl
                    label="Ambient"
                    value={options.ambient}
                    step={0.05}
                    min={0}
                    max={1}
                    onChange={(v) => setOption("ambient", v)}
                  />
                ) : null}
                {usesLight("specular") ? (
                  <NumberControl
                    label="Specular"
                    value={options.specular}
                    step={0.05}
                    min={0}
                    max={1.5}
                    onChange={(v) => setOption("specular", v)}
                  />
                ) : null}
                {usesLight("shininess") ? (
                  <NumberControl
                    label="Shininess"
                    value={options.shininess}
                    step={1}
                    min={1}
                    max={128}
                    onChange={(v) => setOption("shininess", v)}
                  />
                ) : null}
                {usesLight("metalness") ? (
                  <NumberControl
                    label="Metalness"
                    value={options.metalness ?? 0}
                    step={0.05}
                    min={0}
                    max={1}
                    onChange={(v) => setOption("metalness", v)}
                  />
                ) : null}
                {usesLight("roughness") ? (
                  <NumberControl
                    label="Roughness"
                    value={options.roughness ?? 0.85}
                    step={0.05}
                    min={0.05}
                    max={1}
                    onChange={(v) => setOption("roughness", v)}
                  />
                ) : null}
                <Boolean
                  label="Wireframe"
                  name="wireframe"
                  value={options.wireframe}
                  onChange={setOption}
                />
              </div>
              <div className="control-cluster">
                <span className="cluster-label">BLOOM</span>
                <Boolean
                  label="Bloom"
                  name="bloom"
                  value={options.bloom}
                  onChange={setOption}
                />
                {tuning && options.bloom ? (
                  <>
                    <NumberControl
                      label="Strength"
                      value={options.glowStrength ?? 1}
                      step={0.1}
                      min={0}
                      max={3}
                      onChange={(v) => setOption("glowStrength", v)}
                    />
                    <NumberControl
                      label="Threshold"
                      value={options.glowThreshold ?? 0.8}
                      step={0.05}
                      min={0}
                      max={2}
                      onChange={(v) => setOption("glowThreshold", v)}
                    />
                    <NumberControl
                      label="Blur"
                      value={options.glowBlur ?? 2}
                      step={0.5}
                      min={0}
                      max={8}
                      onChange={(v) => setOption("glowBlur", v)}
                    />
                    <NumberControl
                      label="Exposure"
                      value={options.exposure ?? 1}
                      step={0.05}
                      min={0.2}
                      max={3}
                      onChange={(v) => setOption("exposure", v)}
                    />
                  </>
                ) : null}
              </div>
            </aside>
          ) : null}
        </div>

        <div className="ui-row ui-row-bottom">
          {visible ? (
            <button
              type="button"
              className="preset-button button"
              onClick={() => setOption("showPresets", true)}
              title="Knot library"
            >
              {presetsIcon}
            </button>
          ) : null}
          {detailed && visible ? (
            <div className="bottom-controls">
              <div className="control-cluster">
                <span className="cluster-label">GEOMETRY</span>
                <NumberControl
                  label="Lift"
                  value={height}
                  step={0.05}
                  min={0}
                  max={5}
                  onChange={(v) => setOption("height", v)}
                />
                <NumberControl
                  label="Tube"
                  value={radius}
                  step={0.01}
                  min={0.02}
                  max={1}
                  onChange={(v) => setOption("radius", v)}
                />
                <NumberControl
                  label="Round"
                  value={roundness}
                  step={0.1}
                  min={0.25}
                  max={5}
                  onChange={(v) => setOption("roundness", v)}
                />
                <NumberControl
                  label="Sharp"
                  value={liftSharp}
                  step={0.05}
                  min={0}
                  max={5}
                  onChange={(v) => setOption("liftSharp", v)}
                />
                <NumberControl
                  label="Smooth"
                  value={smooth}
                  step={1}
                  min={0}
                  max={12}
                  onChange={(v) => setOption("smooth", v)}
                />
              </div>
            </div>
          ) : null}

          {showDiagram && visible ? (
            <DiagramPanel
              diagram={knot}
              mode={mode}
              expanded={expanded}
              onMode={(m) => setOption("mode", m)}
              onExpand={() => setOption("expanded", !expanded)}
              onHide={() => setOption("showDiagram", false)}
              onDraw={onDraw}
              onFlip={onFlip}
            />
          ) : null}
        </div>
      </main>
    </>
  );
}
