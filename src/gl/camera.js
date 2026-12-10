import { mat4 } from 'gl-matrix'

export function createCamera() {
  return { yaw: 1.0, pitch: 0.25, distance: 7.5, fov: 48, projection: 'perspective', target: [0, 0, 0] }
}

export function cameraMatrices(camera, aspect) {
  const cp = Math.cos(camera.pitch)
  const eye = [
    camera.target[0] + camera.distance * cp * Math.sin(camera.yaw),
    camera.target[1] + camera.distance * Math.sin(camera.pitch),
    camera.target[2] + camera.distance * cp * Math.cos(camera.yaw),
  ]
  const view = mat4.lookAt(mat4.create(), eye, camera.target, [0, 1, 0])
  let projection
  if (camera.projection === 'orthographic') {
    const half = camera.distance * Math.tan((camera.fov * Math.PI) / 360)
    projection = mat4.ortho(
      mat4.create(), -half * aspect, half * aspect, -half, half, -20, 100
    )
  } else {
    projection = mat4.perspective(mat4.create(), (camera.fov * Math.PI) / 180, aspect, 0.1, 100)
  }
  return { eye, view, projection }
}

export function attachOrbitControls(canvas, camera, onChange) {
  let dragging = false
  let lastX = 0
  let lastY = 0

  const down = (e) => {
    if (e.button !== 0) return
    dragging = true
    lastX = e.clientX
    lastY = e.clientY
    canvas.setPointerCapture(e.pointerId)
  }
  const move = (e) => {
    if (!dragging) return
    camera.yaw -= (e.clientX - lastX) * 0.008
    camera.pitch = Math.max(-1.45, Math.min(1.45, camera.pitch + (e.clientY - lastY) * 0.008))
    lastX = e.clientX
    lastY = e.clientY
    onChange()
  }
  const up = (e) => {
    dragging = false
    if (canvas.hasPointerCapture(e.pointerId)) canvas.releasePointerCapture(e.pointerId)
  }
  const wheel = (e) => {
    e.preventDefault()
    camera.distance = Math.max(2.5, Math.min(24, camera.distance * Math.exp(e.deltaY * 0.001)))
    onChange()
  }

  canvas.addEventListener('pointerdown', down)
  canvas.addEventListener('pointermove', move)
  canvas.addEventListener('pointerup', up)
  canvas.addEventListener('pointercancel', up)
  canvas.addEventListener('wheel', wheel, { passive: false })
  return () => {
    canvas.removeEventListener('pointerdown', down)
    canvas.removeEventListener('pointermove', move)
    canvas.removeEventListener('pointerup', up)
    canvas.removeEventListener('pointercancel', up)
    canvas.removeEventListener('wheel', wheel)
  }
}
