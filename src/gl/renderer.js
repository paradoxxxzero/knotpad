import { mat4 } from "gl-matrix";
import {
  fragmentSource,
  vertexSource,
  bloomExtractSource,
  blurSource,
  compositeSource,
} from "./shaders.js";

const SHADING = {
  ads: 0,
  gouraud: 1,
  unlit: 2,
  normal: 3,
  cel: 4,
  glass: 5,
  pbr: 6,
};

function compile(gl, type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(shader);
    gl.deleteShader(shader);
    throw new Error(`Shader compile error: ${log}`);
  }
  return shader;
}

function createProgram(gl, vs, fs) {
  const program = gl.createProgram();
  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
    throw new Error(`Program link error: ${gl.getProgramInfoLog(program)}`);
  }
  return program;
}

export function createRenderer(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) throw new Error("WebGL2 is not available in this browser");

  // Float color buffers are an optional extension in WebGL2; fall back to RGBA8.
  const floatColorOk = !!(
    gl.getExtension("EXT_color_buffer_float") ||
    gl.getExtension("EXT_color_buffer_half_float")
  );

  const vs = compile(gl, gl.VERTEX_SHADER, vertexSource);
  const fs = compile(gl, gl.FRAGMENT_SHADER, fragmentSource);
  const program = createProgram(gl, vs, fs);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  // Bloom shaders
  const extractVs = compile(
    gl,
    gl.VERTEX_SHADER,
    `#version 300 es
    in vec2 aPos; out vec2 vTex; void main() { vTex = aPos * 0.5 + 0.5; gl_Position = vec4(aPos, 0.0, 1.0); }`,
  );
  const extractFs = compile(gl, gl.FRAGMENT_SHADER, bloomExtractSource);
  const extractProg = createProgram(gl, extractVs, extractFs);
  const blurFs = compile(gl, gl.FRAGMENT_SHADER, blurSource);
  const blurProg = createProgram(gl, extractVs, blurFs);
  const compFs = compile(gl, gl.FRAGMENT_SHADER, compositeSource);
  const compProg = createProgram(gl, extractVs, compFs);

  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);
  const positionBuffer = gl.createBuffer();
  const normalBuffer = gl.createBuffer();
  const colorBuffer = gl.createBuffer();
  const indexBuffer = gl.createBuffer();
  const wireBuffer = gl.createBuffer();
  const aPosition = gl.getAttribLocation(program, "aPosition");
  const aNormal = gl.getAttribLocation(program, "aNormal");
  gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
  gl.enableVertexAttribArray(aPosition);
  gl.vertexAttribPointer(aPosition, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
  gl.enableVertexAttribArray(aNormal);
  gl.vertexAttribPointer(aNormal, 3, gl.FLOAT, false, 0, 0);
  const aColor = gl.getAttribLocation(program, "aColor");
  gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
  gl.enableVertexAttribArray(aColor);
  gl.vertexAttribPointer(aColor, 3, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
  gl.bindVertexArray(null);

  // Full-screen quad for bloom
  const quadVAO = gl.createVertexArray();
  gl.bindVertexArray(quadVAO);
  const quadBuffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, quadBuffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
    gl.STATIC_DRAW,
  );
  const aPos = gl.getAttribLocation(extractProg, "aPos");
  gl.enableVertexAttribArray(aPos);
  gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  // Framebuffers. The bloom path needs the scene offscreen; to keep hardware
  // anti-aliasing there (the direct path gets it from the multisampled default
  // framebuffer), the scene renders into a multisampled renderbuffer pair and
  // is resolve-blitted into the single-sample sceneTex the bloom passes read.
  const sceneFB = gl.createFramebuffer();
  const sceneTex = gl.createTexture();
  const sceneDepth = gl.createRenderbuffer();
  const sceneMS = gl.createFramebuffer();
  const msColor = gl.createRenderbuffer();
  const msDepth = gl.createRenderbuffer();
  const bloomFB = gl.createFramebuffer();
  const bloomTex = gl.createTexture();
  const blurFB = gl.createFramebuffer();
  const blurTex = gl.createTexture();
  const msSamples = Math.min(4, gl.getParameter(gl.MAX_SAMPLES) || 0);
  let msaaOK = false;

  const loc = {
    projection: gl.getUniformLocation(program, "uProjection"),
    view: gl.getUniformLocation(program, "uView"),
    model: gl.getUniformLocation(program, "uModel"),
    color: gl.getUniformLocation(program, "uColor"),
    camera: gl.getUniformLocation(program, "uCamera"),
    ambient: gl.getUniformLocation(program, "uAmbient"),
    specular: gl.getUniformLocation(program, "uSpecular"),
    shininess: gl.getUniformLocation(program, "uShininess"),
    shading: gl.getUniformLocation(program, "uShading"),
    alpha: gl.getUniformLocation(program, "uAlpha"),
    expand: gl.getUniformLocation(program, "uExpand"),
    metalness: gl.getUniformLocation(program, "uMetalness"),
    roughness: gl.getUniformLocation(program, "uRoughness"),
    emissive: gl.getUniformLocation(program, "uEmissive"),
    useVertexColor: gl.getUniformLocation(program, "uUseVertexColor"),
  };

  let indexCount = 0;
  let wireCount = 0;
  let useVertexColor = false;
  let options = {
    color: [0.35, 0.72, 1],
    background: [0.008, 0.012, 0.025],
    ambient: 0.22,
    specular: 0.55,
    shininess: 40,
    metalness: 0,
    roughness: 0.85,
    emissive: [0, 0, 0],
    glowStrength: 1.0,
    glowThreshold: 0.8,
    glowBlur: 2.0,
    exposure: 1.0,
    wireframe: false,
    shading: "ads",
    supersampling: 1,
    radius: 0.09,
    bloom: false,
  };

  gl.enable(gl.DEPTH_TEST);
  gl.clearColor(...options.background, 1);

  const attachColor = (fb, tex) => {
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb);
    gl.framebufferTexture2D(
      gl.FRAMEBUFFER,
      gl.COLOR_ATTACHMENT0,
      gl.TEXTURE_2D,
      tex,
      0,
    );
  };
  // Check only once an FBO is fully assembled: mid-resize its attachments
  // momentarily have mismatched sizes, which is not a real failure.
  const checkFramebuffer = (name) => {
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE) {
      console.warn(`knotpad: incomplete framebuffer (${name})`);
    }
  };

  // w and h are already in device pixels (render() scales by the supersampling
  // factor before calling).
  const resize = (width, height) => {
    // RGBA16F attachments need EXT_color_buffer_float (or _half_float); fall back to RGBA8.
    const internal = floatColorOk ? gl.RGBA16F : gl.RGBA8;
    const type = floatColorOk ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;

    for (const tex of [sceneTex, bloomTex, blurTex]) {
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        internal,
        width,
        height,
        0,
        gl.RGBA,
        type,
        null,
      );
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    }

    attachColor(sceneFB, sceneTex);
    gl.bindRenderbuffer(gl.RENDERBUFFER, sceneDepth);
    gl.renderbufferStorage(
      gl.RENDERBUFFER,
      gl.DEPTH_COMPONENT24,
      width,
      height,
    );
    gl.framebufferRenderbuffer(
      gl.FRAMEBUFFER,
      gl.DEPTH_ATTACHMENT,
      gl.RENDERBUFFER,
      sceneDepth,
    );
    checkFramebuffer("scene");

    // Multisampled scene target; if the driver refuses (e.g. float MSAA),
    // msaaOK stays false and the bloom path falls back to single-sample.
    msaaOK = false;
    if (msSamples > 1) {
      gl.bindRenderbuffer(gl.RENDERBUFFER, msColor);
      gl.renderbufferStorageMultisample(
        gl.RENDERBUFFER,
        msSamples,
        internal,
        width,
        height,
      );
      gl.bindRenderbuffer(gl.RENDERBUFFER, msDepth);
      gl.renderbufferStorageMultisample(
        gl.RENDERBUFFER,
        msSamples,
        gl.DEPTH_COMPONENT24,
        width,
        height,
      );
      gl.bindFramebuffer(gl.FRAMEBUFFER, sceneMS);
      gl.framebufferRenderbuffer(
        gl.FRAMEBUFFER,
        gl.COLOR_ATTACHMENT0,
        gl.RENDERBUFFER,
        msColor,
      );
      gl.framebufferRenderbuffer(
        gl.FRAMEBUFFER,
        gl.DEPTH_ATTACHMENT,
        gl.RENDERBUFFER,
        msDepth,
      );
      msaaOK =
        gl.checkFramebufferStatus(gl.FRAMEBUFFER) === gl.FRAMEBUFFER_COMPLETE;
    }

    attachColor(bloomFB, bloomTex);
    checkFramebuffer("bloom");
    attachColor(blurFB, blurTex);
    checkFramebuffer("blur");

    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
  };

  const setUniforms = (
    { eye, view, projection },
    color,
    alpha,
    expand,
    shading,
  ) => {
    gl.uniformMatrix4fv(loc.projection, false, projection);
    gl.uniformMatrix4fv(loc.view, false, view);
    gl.uniformMatrix4fv(loc.model, false, mat4.create());
    gl.uniform3fv(loc.color, color);
    gl.uniform3fv(loc.camera, eye);
    gl.uniform1f(loc.ambient, options.ambient);
    gl.uniform1f(loc.specular, options.specular);
    gl.uniform1f(loc.shininess, options.shininess);
    gl.uniform1f(loc.metalness, options.metalness);
    gl.uniform1f(loc.roughness, options.roughness);
    gl.uniform3fv(loc.emissive, options.emissive);
    gl.uniform1i(loc.shading, shading);
    gl.uniform1f(loc.alpha, alpha);
    gl.uniform1f(loc.expand, expand);
    gl.uniform1i(loc.useVertexColor, useVertexColor ? 1 : 0);
  };

  return {
    gl,
    setMesh(mesh) {
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, positionBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.positions, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ARRAY_BUFFER, normalBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, mesh.normals, gl.STATIC_DRAW);
      useVertexColor = !!mesh.colors;
      gl.bindBuffer(gl.ARRAY_BUFFER, colorBuffer);
      if (mesh.colors) {
        gl.bufferData(gl.ARRAY_BUFFER, mesh.colors, gl.STATIC_DRAW);
      } else {
        // Zero-filled storage of the right size; vColor is ignored unless
        // uUseVertexColor is on.
        gl.bufferData(
          gl.ARRAY_BUFFER,
          (mesh.positions.length / 3) * 12,
          gl.STATIC_DRAW,
        );
      }
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.indices, gl.STATIC_DRAW);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wireBuffer);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, mesh.wireIndices, gl.STATIC_DRAW);
      indexCount = mesh.indices.length;
      wireCount = mesh.wireIndices.length;
      gl.bindVertexArray(null);
    },
    setOptions(next) {
      options = { ...options, ...next };
      gl.clearColor(...options.background, 1);
    },
    render(camera) {
      // Supersampling is the absolute render scale over CSS pixels: 1 = CSS
      // resolution, 2 = 2x in each axis, and so on.
      const dpr = Math.max(0.5, options.supersampling || 1);
      let width = Math.max(1, Math.round(canvas.clientWidth * dpr));
      let height = Math.max(1, Math.round(canvas.clientHeight * dpr));
      // Large backing stores become unreliable on some drivers (a 31MP
      // buffer on a 2816px-wide window rendered sheared off-center); 14MP
      // is the verified-good ceiling with margin, and supersampling beyond
      // it buys nothing visible — clamp the store.
      const budget = 14e6;
      const pixels = width * height;
      if (pixels > budget) {
        const s = Math.sqrt(budget / pixels);
        width = Math.max(1, Math.floor(width * s));
        height = Math.max(1, Math.floor(height * s));
      }
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        resize(width, height);
      }
      gl.viewport(0, 0, canvas.width, canvas.height);

      const useBloom = options.bloom;
      // Render scene offscreen when bloom needs it (multisampled when the
      // driver allows), otherwise straight to the multisampled default.
      gl.bindFramebuffer(
        gl.FRAMEBUFFER,
        useBloom ? (msaaOK ? sceneMS : sceneFB) : null,
      );
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.useProgram(program);
      gl.bindVertexArray(vao);
      const code = SHADING[options.shading] ?? 0;
      // Glass blends against the background; draw without depth writes so
      // overlapping strands accumulate instead of occluding each other.
      const transparent = code === SHADING.glass;
      if (transparent) {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
      }

      if (options.wireframe) {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, wireBuffer);
        setUniforms(camera, options.color, 1, 0, 2);
        gl.drawElements(gl.LINES, wireCount, gl.UNSIGNED_INT, 0);
      } else {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuffer);
        setUniforms(camera, options.color, 1, 0, code);
        gl.drawElements(gl.TRIANGLES, indexCount, gl.UNSIGNED_INT, 0);
      }
      gl.bindVertexArray(null);

      if (transparent) {
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }

      if (useBloom) {
        // Resolve the multisampled scene into the texture the passes read.
        if (msaaOK) {
          gl.bindFramebuffer(gl.READ_FRAMEBUFFER, sceneMS);
          gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, sceneFB);
          gl.blitFramebuffer(
            0,
            0,
            canvas.width,
            canvas.height,
            0,
            0,
            canvas.width,
            canvas.height,
            gl.COLOR_BUFFER_BIT,
            gl.NEAREST,
          );
        }
        // Extract bright areas
        gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFB);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(extractProg);
        gl.bindVertexArray(quadVAO);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sceneTex);
        gl.uniform1i(gl.getUniformLocation(extractProg, "uScene"), 0);
        gl.uniform1f(
          gl.getUniformLocation(extractProg, "uThreshold"),
          options.glowThreshold,
        );
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // Horizontal blur
        gl.bindFramebuffer(gl.FRAMEBUFFER, blurFB);
        gl.useProgram(blurProg);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, bloomTex);
        gl.uniform1i(gl.getUniformLocation(blurProg, "uImage"), 0);
        gl.uniform2f(gl.getUniformLocation(blurProg, "uDirection"), 1, 0);
        gl.uniform1f(
          gl.getUniformLocation(blurProg, "uBlurSize"),
          options.glowBlur,
        );
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // Vertical blur
        gl.bindFramebuffer(gl.FRAMEBUFFER, bloomFB);
        gl.useProgram(blurProg);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, blurTex);
        gl.uniform1i(gl.getUniformLocation(blurProg, "uImage"), 0);
        gl.uniform2f(gl.getUniformLocation(blurProg, "uDirection"), 0, 1);
        gl.uniform1f(
          gl.getUniformLocation(blurProg, "uBlurSize"),
          options.glowBlur,
        );
        gl.drawArrays(gl.TRIANGLES, 0, 6);

        // Composite
        gl.bindFramebuffer(gl.FRAMEBUFFER, null);
        gl.viewport(0, 0, canvas.width, canvas.height);
        gl.useProgram(compProg);
        gl.activeTexture(gl.TEXTURE0);
        gl.bindTexture(gl.TEXTURE_2D, sceneTex);
        gl.activeTexture(gl.TEXTURE1);
        gl.bindTexture(gl.TEXTURE_2D, bloomTex);
        gl.uniform1i(gl.getUniformLocation(compProg, "uScene"), 0);
        gl.uniform1i(gl.getUniformLocation(compProg, "uBloom"), 1);
        gl.uniform1f(
          gl.getUniformLocation(compProg, "uBloomStrength"),
          options.glowStrength,
        );
        gl.uniform1f(
          gl.getUniformLocation(compProg, "uExposure"),
          options.exposure,
        );
        gl.drawArrays(gl.TRIANGLES, 0, 6);
        gl.bindVertexArray(null);
      }
    },
    dispose() {
      gl.deleteBuffer(positionBuffer);
      gl.deleteBuffer(normalBuffer);
      gl.deleteBuffer(colorBuffer);
      gl.deleteBuffer(indexBuffer);
      gl.deleteBuffer(wireBuffer);
      gl.deleteVertexArray(vao);
      gl.deleteVertexArray(quadVAO);
      gl.deleteBuffer(quadBuffer);
      gl.deleteFramebuffer(sceneFB);
      gl.deleteFramebuffer(sceneMS);
      gl.deleteFramebuffer(bloomFB);
      gl.deleteFramebuffer(blurFB);
      gl.deleteTexture(sceneTex);
      gl.deleteTexture(bloomTex);
      gl.deleteTexture(blurTex);
      gl.deleteRenderbuffer(sceneDepth);
      gl.deleteRenderbuffer(msColor);
      gl.deleteRenderbuffer(msDepth);
      gl.deleteProgram(program);
      gl.deleteProgram(extractProg);
      gl.deleteProgram(blurProg);
      gl.deleteProgram(compProg);
    },
  };
}
