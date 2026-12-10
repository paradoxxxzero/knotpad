import { useEffect, useRef, useState } from 'react'
import { attachOrbitControls, cameraMatrices, createCamera } from '../gl/camera.js'
import { createRenderer } from '../gl/renderer.js'

export default function KnotCanvas({ mesh, spin, color, cameraRef }) {
  const canvasRef = useRef(null)
  const rendererRef = useRef(null)
  const camera = useRef(createCamera())
  const spinRef = useRef(spin)
  const [error, setError] = useState(null)

  useEffect(() => {
    spinRef.current = spin
  }, [spin])

  useEffect(() => {
    try {
      const renderer = createRenderer(canvasRef.current)
      rendererRef.current = renderer
      cameraRef.current = camera.current
      renderer.setMesh(mesh)
      renderer.setColor(color)
      const detach = attachOrbitControls(canvasRef.current, camera.current, () => {})
      let frame
      const loop = () => {
        if (spinRef.current) camera.current.yaw += 0.0025
        const canvas = canvasRef.current
        const aspect = canvas ? canvas.clientWidth / Math.max(1, canvas.clientHeight) : 1
        renderer.render(cameraMatrices(camera.current, aspect))
        frame = requestAnimationFrame(loop)
      }
      loop()
      return () => {
        cancelAnimationFrame(frame)
        detach()
        renderer.dispose()
        rendererRef.current = null
        cameraRef.current = null
      }
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    rendererRef.current?.setMesh(mesh)
  }, [mesh])

  useEffect(() => {
    rendererRef.current?.setColor(color)
  }, [color])

  if (error) return <aside className="global-error">{error}</aside>
  return <canvas ref={canvasRef} className="webgl-canvas" />
}
