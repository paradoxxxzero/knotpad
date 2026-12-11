import { mat4 } from "gl-matrix";

export function createCamera() {
  return {
    yaw: 1.0,
    pitch: 0.25,
    distance: 7.5,
    fov: 48,
    projection: "perspective",
    target: [0, 0, 0],
  };
}

export function cameraMatrices(camera, aspect) {
  // A portrait viewport shares the vertical FOV but sees far less
  // horizontally, so the knot overflows the narrow side. Ease the camera
  // back by aspect^-0.75 — breathing room without shrinking the knot to a
  // postage stamp — and leave the stored distance (zoom, reset) untouched.
  const distance =
    aspect < 1 ? camera.distance * (1 / aspect) ** 0.75 : camera.distance;
  const cp = Math.cos(camera.pitch);
  const eye = [
    camera.target[0] + distance * cp * Math.sin(camera.yaw),
    camera.target[1] + distance * Math.sin(camera.pitch),
    camera.target[2] + distance * cp * Math.cos(camera.yaw),
  ];
  const view = mat4.lookAt(mat4.create(), eye, camera.target, [0, 1, 0]);
  let projection;
  if (camera.projection === "orthographic") {
    const half = distance * Math.tan((camera.fov * Math.PI) / 360);
    projection = mat4.ortho(
      mat4.create(),
      -half * aspect,
      half * aspect,
      -half,
      half,
      -20,
      100,
    );
  } else {
    projection = mat4.perspective(
      mat4.create(),
      (camera.fov * Math.PI) / 180,
      aspect,
      0.1,
      100,
    );
  }
  return { eye, view, projection };
}

export function attachOrbitControls(canvas, camera, onChange) {
  // One finger (or mouse button) rotates; two fingers pinch-zoom.
  const pointers = new Map();
  let pinchDist = 0;

  const pinchDistance = () => {
    const [a, b] = [...pointers.values()];
    return Math.hypot(a.x - b.x, a.y - b.y);
  };

  const down = (e) => {
    if (e.button !== 0) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) pinchDist = pinchDistance();
    try {
      canvas.setPointerCapture(e.pointerId);
    } catch {
      /* synthetic events */
    }
  };
  const move = (e) => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 1) {
      camera.yaw -= (e.clientX - prev.x) * 0.008;
      camera.pitch = Math.max(
        -1.45,
        Math.min(1.45, camera.pitch + (e.clientY - prev.y) * 0.008),
      );
      onChange();
    } else if (pointers.size === 2) {
      const d = pinchDistance();
      if (pinchDist > 0 && d > 0) {
        camera.distance = Math.max(
          2.5,
          Math.min(24, camera.distance * (pinchDist / d)),
        );
        onChange();
      }
      pinchDist = d;
    }
  };
  const up = (e) => {
    pointers.delete(e.pointerId);
    if (pointers.size < 2) pinchDist = 0;
    try {
      if (canvas.hasPointerCapture(e.pointerId))
        canvas.releasePointerCapture(e.pointerId);
    } catch {
      /* synthetic events */
    }
  };
  const wheel = (e) => {
    e.preventDefault();
    camera.distance = Math.max(
      2.5,
      Math.min(24, camera.distance * Math.exp(e.deltaY * 0.001)),
    );
    onChange();
  };

  canvas.addEventListener("pointerdown", down);
  canvas.addEventListener("pointermove", move);
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("wheel", wheel, { passive: false });
  return () => {
    canvas.removeEventListener("pointerdown", down);
    canvas.removeEventListener("pointermove", move);
    canvas.removeEventListener("pointerup", up);
    canvas.removeEventListener("pointercancel", up);
    canvas.removeEventListener("wheel", wheel);
  };
}
