import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import KnotCanvas from './components/KnotCanvas.jsx'
import UI from './components/UI.jsx'
import { braidToDiagram } from './core/braid.js'
import { diagramToCurves } from './core/lift.js'
import { parseBraid } from './core/notation.js'
import { buildTube } from './gl/tube.js'

const DEFAULT_BRAID = '1 1 1'
const DEFAULT_OPTIONS = {
  density: 'simple',
  readable: false,
  spin: true,
  showDiagram: true,
  expanded: false,
  mode: 'view',
  height: 0.8,
  radius: 0.085,
  color: [0.35, 0.72, 1.0],
  showPresets: false,
}

const encode = (value) =>
  btoa(String.fromCharCode(...new TextEncoder().encode(JSON.stringify(value))))
const decode = (hash) =>
  JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(hash), (c) => c.charCodeAt(0))))

function initialState() {
  let saved = {}
  try {
    if (window.location.hash) saved = decode(window.location.hash.slice(1))
  } catch (e) {
    console.warn('Ignoring invalid link state', e)
  }
  const braid = typeof saved.b === 'string' ? saved.b : DEFAULT_BRAID
  const parsed = parseBraid(braid)
  const options = { ...DEFAULT_OPTIONS, ...(saved.o ?? {}) }
  options.showPresets = false
  return {
    braid: parsed.state === 'ok' ? braid : DEFAULT_BRAID,
    diagram: braidToDiagram(parsed.state === 'ok' ? parsed.tokens : parseBraid(DEFAULT_BRAID).tokens),
    options,
  }
}

export default function App() {
  const [initial] = useState(initialState)
  const [braidText, setBraidText] = useState(initial.braid)
  const [knot, setKnot] = useState(initial.diagram)
  const [source, setSource] = useState('preset')
  const [options, setOptions] = useState(initial.options)
  const cameraRef = useRef(null)

  const parse = useMemo(() => parseBraid(braidText), [braidText])
  const curves = useMemo(() => diagramToCurves(knot, { height: options.height }), [knot, options.height])
  const mesh = useMemo(() => buildTube(curves, options.radius), [curves, options.radius])

  const setOption = useCallback((key, value) => {
    setOptions((prev) => (prev[key] === value ? prev : { ...prev, [key]: value }))
  }, [])

  const onBraidChange = useCallback((text) => {
    setBraidText(text)
    const result = parseBraid(text)
    if (result.state === 'ok') {
      setKnot(braidToDiagram(result.tokens))
      setSource('braid')
      setOptions((prev) => ({ ...prev, mode: 'view' }))
    }
  }, [])

  const onPreset = useCallback((preset) => {
    setBraidText(preset.braid)
    const tokens = parseBraid(preset.braid).tokens
    setKnot(braidToDiagram(tokens, preset.name))
    setSource('preset')
    setOptions((prev) => ({ ...prev, showPresets: false, mode: 'view' }))
  }, [])

  const onDraw = useCallback((diagram) => {
    setKnot(diagram)
    setSource('draw')
  }, [])

  const onFlip = useCallback((index) => {
    setKnot((prev) => ({
      ...prev,
      crossings: prev.crossings.map((c, i) =>
        i === index ? { ...c, over: c.under, under: c.over } : c
      ),
    }))
  }, [])

  useEffect(() => {
    const state = { b: braidText, o: { ...options, showPresets: false } }
    try {
      window.history.replaceState(null, '', `#${encode(state)}`)
    } catch (e) {
      console.warn('Could not save link state', e)
    }
  }, [braidText, options])

  useEffect(() => {
    const onPop = () => {
      try {
        if (!window.location.hash) return
        const saved = decode(window.location.hash.slice(1))
        if (typeof saved.b === 'string') onBraidChange(saved.b)
        if (saved.o) setOptions((prev) => ({ ...prev, ...saved.o, showPresets: false }))
      } catch (e) {
        console.warn('Could not restore link state', e)
      }
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [onBraidChange])

  return (
    <>
      <KnotCanvas mesh={mesh} spin={options.spin} color={options.color} cameraRef={cameraRef} />
      <UI
        braidText={braidText}
        parse={parse}
        knot={knot}
        source={source}
        options={options}
        setOption={setOption}
        onBraidChange={onBraidChange}
        onPreset={onPreset}
        onDraw={onDraw}
        onFlip={onFlip}
        cameraRef={cameraRef}
      />
    </>
  )
}
