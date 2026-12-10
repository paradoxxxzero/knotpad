import { mat4 } from 'gl-matrix'
import { fragmentSource, vertexSource, bloomExtractSource, blurSource, compositeSource } from './shaders.js'

const SHADING = { ads: 0, gouraud: 1, unlit: 2, normal: 3, cel: 4 }

function compile(gl, type, source) {
  const shader = gl.createShader(type)
  gl.shaderSource(shader, source)
  gl.compileShader(shader)
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader)
    gl.deleteShader(shader)
    throw new Error(`Shader compile error: ${log}`)
  }
  return shader
}

function createProgram(gl, vs, fs) {
  const program = gl.createProgram()
  gl.attachShader(program, vs)
  gl.attachShader(program, fs)
  gl.linkProgram(program)
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Program link error: ${gl.getProgramInfoLog(program)}`)
  }
  return program
}

export function createRenderer(canvas) {
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false })
  if (!gl) throw new Error('WebGL2 is not available in this browser')

  const vs = compile(gl, gl.VERTEX_SHADER, vertexSource)
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentSource)
  const program = createProgram(gl, vs, fs)
  gl.deleteShader(vs)
  gl.deleteShader(fs)

  // Bloom shaders
  const extractVs = compile(gl, gl.VERTEX_SHADER, `#version 300 es
    in vec2 aPos; out vec2 vTex; void main() { vTex = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`)
  const extractFs = compile(gl, gl.FRAGMENT_SHADER, bloomExtractSource)
  const extractProg = createProgram(gl, extractVs, extractFs)
  const blurFs = compile(gl, gl.FRAGMENT_SHADER, blurSource)
  const blurProg = createProgram(gl, extractVs, blurFs)
  const compFs = compile(gl, gl.FRAGMENT_SHADER, compositeSource)
  const compProg = createProgram(gl, extractVs, compFs)

  const vao = gl.createVertexArray()
  gl.bindVertexArray(vao)
  const positionBuffer = gl.createBuffer()
  const normalBuffer = gl.createBuffer()
  const indexBuffer = gl.createBuffer()
  const wireBuffer = gl.createBuffer()
  const aPosition = gl.getAttribLocation(program, 'aPosition')
  const aNormal = gl.getAttribLocation(program, 'aNormal')
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
  gl.enableVertexAttribArray(aPosition)
  gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer)
  gl.enableVertexAttribArray(aNormal)
  gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0)
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
  gl.bindVertexArray(null)

  // Full-screen quad for bloom
  const quadVAO = gl.createVertexArray()
  gl.bindVertexArray(quadVAO)
  const quadBuffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW)
  const aPos = gl.getAttribLocation(extractProg, 'aPos')
  gl.enableVertexAttribArray(aPos)
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0)
  gl.bindVertexArray(null)

  // Framebuffers
  const sceneFB = gl.createFramebuffer()
  const sceneTex = gl.createTexture()
  const sceneDepth = gl.createRenderbuffer()
  const bloomFB = gl.createFramebuffer()
  const bloomTex = gl.createTexture()
  const blurFB = gl.createFramebuffer()
  const blurTex = gl.createTexture()

  const loc = {
    projection: gl.getUniformLocation(program, 'uProjection'),
    view: gl.getUniformLocation(program, 'uView'),
    model: gl.getUniformLocation(program, 'uModel'),
    color: gl.getUniformLocation(program, 'uColor'),
    camera: gl.getUniformLocation(program, 'uCamera'),
    ambient: gl.getUniformLocation(program, 'uAmbient'),
    specular: gl.getUniformLocation(program, 'uSpecular'),
    shininess: gl.getUniformLocation(program, 'uShininess'),
    shading: gl.getUniformLocation(program, 'uShading'),
    alpha: gl.getUniformLocation(program, 'uAlpha'),
    expand: gl.getUniformLocation(program, 'uExpand'),
    metalness: gl.getUniformLocation(program, 'uMetalness'),
    roughness: gl.getUniformLocation(program, 'uRoughness'),
    emissive: gl.getUniformLocation(program, 'uEmissive'),
  }

  let indexCount = 0
  let wireCount = 0
  let options = {
    color: [0.35, 0.72, 1],
    background: [0.008, 0.012, 0.025],
    ambient: 0.22,
    specular: 0.55,
    shininess: 40,
    metalness: 0,
    roughness: 0.85,
    emissive: [0, 0, 0],
    glow: false,
    glowStrength: 1.0,
    glowThreshold: 0.8,
    glowBlur: 2.0,
    exposure: 1.0,
    wireframe: false,
    shading: 'ads',
    supersampling: 1,
    radius: 0.085,
    bloom: false,
  }

  gl.enable(gl.DEPTH_TEST)
  gl.clearColor(...options.background, 1)

  const resize = (w, h) => {
    const dpr = Math.min(window.devicePixelRatio || 1, options.supersampling)
    const width = Math.max(1, Math.round(w * dpr))
    const height = Math.max(1, Math.round(h * dpr))
    
    gl.bindTexture(gl.TEXTURE_2D, sceneTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.FLOAT, null)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFB)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, sceneTex, 0)
    gl.bindRenderbuffer(gl.RENDERBUFFER, sceneDepth)
    gl.renderbufferStorage(gl.RENDERBUFFER, gl.DEPTH_COMPONENT24, width, height)
    gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, sceneDepth)
    
    gl.bindTexture(gl.TEXTURE_2D, bloomTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.FLOAT, null)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFB)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, bloomTex, 0)
    
    gl.bindTexture(gl.TEXTURE_2D, blurTex)
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, width, height, 0, gl.RGBA, gl.FLOAT, null)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR)
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR)
    gl.bindFramebuffer(gl.FRAMEBUFFER, blurFB)
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, blurTex, 0)
    
    gl.bindFramebuffer(gl.FRAMEBUFFER, null)
  }

  const setUniforms = ({ eye, view, projection }, color, alpha, expand, shading) => {
    gl.uniformMatrix4fv(loc.projection, false, projection)
    gl.uniformMatrix4fv(loc.view, false, view)
    gl.uniformMatrix4fv(loc.model, false, mat4.create())
    gl.uniform3fv(loc.color, color)
    gl.uniform3fv(loc.camera, eye)
    gl.uniform1f(loc.ambient, options.ambient)
    gl.uniform1f(loc.specular, options.specular)
    gl.uniform1f(loc.shininess, options.shininess)
    gl.uniform1f(loc.metalness, options.metalness)
    gl.uniform1f(loc.roughness, options.roughness)
    gl.uniform3fv(loc.emissive, options.emissive)
    gl.uniform1i(loc.shading, shading)
    gl.uniform1f(loc.alpha, alpha)
    gl.uniform1f(loc.expand, expand)
  }

  return {
    gl,
    setMesh(mesh) {
      gl.bindVertexArray(vao)
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer)
      gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW)
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wireBuffer)
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.wireIndices, gl.STATIC_DRAW)
      indexCount = mesh.indices.length
      wireCount = mesh.wireIndices.length
      gl.bindVertexArray(null)
    },
    setOptions(next) {
      options = { ...options, ...next }
      gl.clearColor(...options.background, 1)
    },
    render(camera) {
      const dpr = Math.min(window.devicePixelRatio || 1, options.supersampling)
      const width = Math.max(1, Math.round(canvas.clientWidth * dpr))
      const height = Math.max(1, Math.round(canvas.clientHeight * dpr))
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width
        canvas.height = height
        resize(width, height)
      }
      gl.viewport(0, 0, canvas.width, canvas.height)

      // Render scene to offscreen
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneFB)
      gl.viewport(0, 0, canvas.width, canvas.height)
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT)
      gl.useProgram(program)
      gl.bindVertexArray(vao)
      const code = SHADING[options.shading] ?? 0

      if (options.wireframe) {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wireBuffer)
        setUniforms(camera, options.color, 1, 0, 2)
        gl.drawElements(gl.LINES, wireCount, gl.UNSIGNED_INT, 0)
      } else {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer)
        setUniforms(camera, options.color, 1, 0, code)
        gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0)
      }
      gl.bindVertexArray(null)
      gl.bindFramebuffer(gl.FRAMEBUFFER, null)

      if (options.bloom && options.glow) {
        // Extract bright areas
        gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFB)
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.useProgram(extractProg)
        gl.bindVertexArray(quadVAO)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, sceneTex)
        gl.uniform1i(gl.getUniformLocation(extractProg, 'uScene'), 0)
        gl.uniform1f(gl.getUniformLocation(extractProg, 'uThreshold'), options.glowThreshold)
        gl.drawArrays(gl.TRIANGLES, 0, 6)

        // Horizontal blur
        gl.bindFramebuffer(gl.FRAMEBUFFER, blurFB)
        gl.useProgram(blurProg)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, bloomTex)
        gl.uniform1i(gl.getUniformLocation(blurProg, 'uImage'), 0)
        gl.uniform2f(gl.getUniformLocation(blurProg, 'uDirection'), 1, 0)
        gl.uniform1f(gl.getUniformLocation(blurProg, 'uBlurSize'), options.glowBlur)
        gl.drawArrays(gl.TRIANGLES, 0, 6)

        // Vertical blur
        gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFB)
        gl.useProgram(blurProg)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, blurTex)
        gl.uniform1i(gl.getUniformLocation(blurProg, 'uImage'), 0)
        gl.uniform2f(gl.getUniformLocation(blurProg, 'uDirection'), 0, 1)
        gl.uniform1f(gl.getUniformLocation(blurProg, 'uBlurSize'), options.glowBlur)
        gl.drawArrays(gl.TRIANGLES, 0, 6)

        // Composite
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.useProgram(compProg)
        gl.activeTexture(gl.TEXTURE0)
        gl.bindTexture(gl.TEXTURE_2D, sceneTex)
        gl.activeTexture(gl.TEXTURE1)
        gl.bindTexture(gl.TEXTURE_2D, bloomTex)
        gl.uniform1i(gl.getUniformLocation(compProg, 'uScene'), 0)
        gl.uniform1i(gl.getUniformLocation(compProg, 'uBloom'), 1)
        gl.uniform1f(gl.getUniformLocation(compProg, 'uBloomStrength'), options.glowStrength)
        gl.uniform1f(gl.getUniformLocation(compProg, 'uExposure'), options.exposure)
        gl.drawArrays(gl.TRIANGLES, 0, 6)
        gl.bindVertexArray(null)
      } else {
        // Just blit scene to screen
        gl.bindFramebuffer(gl.FRAMEBUFFER, null)
        gl.viewport(0, 0, canvas.width, canvas.height)
        gl.blitFramebuffer(0, 0, canvas.width, canvas.height, 0, 0, canvas.width, canvas.height, gl.COLOR_BUFFER_BIT, gl.LINEAR)
      }
    },
    dispose() {
      gl.deleteBuffer(positionBuffer)
      gl.deleteBuffer(normalBuffer)
      gl.deleteBuffer(indexBuffer)
      gl.deleteBuffer(wireBuffer)
      gl.deleteVertexArray(vao)
      gl.deleteVertexArray(quadVAO)
      gl.deleteBuffer(quadBuffer)
      gl.deleteFramebuffer(sceneFB)
      gl.deleteFramebuffer(bloomFB)
      gl.deleteFramebuffer(blurFB)
      gl.deleteTexture(sceneTex)
      gl.deleteTexture(bloomTex)
      gl.deleteTexture(blurTex)
      gl.deleteRenderbuffer(sceneDepth)
      gl.deleteProgram(program)
      gl.deleteProgram(extractProg)
      gl.deleteProgram(blurProg)
      gl.deleteProgram(compProg)
    },
  }
}
