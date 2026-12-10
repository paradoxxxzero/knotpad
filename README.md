# Knotpad

An interactive knot-theory visualiser: edit a braid word and watch the knot diagram and its 3D tube update together.

```sh
npm install
npm run dev
```

Then open the URL Vite prints (usually `http://localhost:5173`).

## What you can do

- **Braid input (top right)** — type a braid word such as `1 -2 1 -2`. The diagram and 3D knot update as soon as the word is valid. Incomplete input (e.g. `1 -`) keeps the last knot; impossible input (e.g. `1 -x`) turns the field red and shows an error. Accepted syntax: `-2`, `2'`, `σ2⁻¹`, `σ₂`, `σ2^-1`.
- **Knot library (bottom left)** — searchable presets: unknot, trefoil, figure-eight, torus knots, and a Hopf link. `Ctrl+←` / `Ctrl+→` cycle through them.
- **Diagram panel (bottom right)** — view crossings, draw a new closed curve, or drag points to edit one. Click a crossing in view mode to flip over/under.
- **3D view** — drag to rotate, scroll to zoom, play/pause auto-rotation, reset the camera. The 3D curve is the 2D diagram lifted into space: over-strands rise, under-strands dip.
- **Controls (eye icon)** — cycle UI density: simple → advanced → full → empty. Advanced mode adds lift height, tube radius, and color. `H` toggles density.

The current braid word and options are stored in the URL hash, so a view can be shared by copying the link.

## Stack

React + Vite, raw WebGL2 with hand-written GLSL shaders and `gl-matrix`, SVG for the 2D diagram. The braid-to-diagram, crossing lift, and tube meshing are all implemented locally in `src/core` and `src/gl`.
