export const vertexSource = `#version 300 es
in vec3 aPosition;
in vec3 aNormal;
uniform mat4 uProjection;
uniform mat4 uView;
uniform mat4 uModel;
out vec3 vNormal;
out vec3 vWorld;
void main() {
  vec4 world = uModel * vec4(aPosition, 1.0);
  vWorld = world.xyz;
  vNormal = mat3(uModel) * aNormal;
  gl_Position = uProjection * uView * world;
}
`

export const fragmentSource = `#version 300 es
precision highp float;
in vec3 vNormal;
in vec3 vWorld;
uniform vec3 uColor;
uniform vec3 uCamera;
out vec4 fragColor;
void main() {
  vec3 N = normalize(vNormal);
  vec3 V = normalize(uCamera - vWorld);
  if (dot(N, V) < 0.0) N = -N;
  vec3 L1 = normalize(vec3(0.55, 0.8, 1.1));
  vec3 L2 = normalize(vec3(-0.8, -0.35, -0.6));
  float diffuse = max(dot(N, L1), 0.0) * 0.75 + max(dot(N, L2), 0.0) * 0.25;
  vec3 H = normalize(L1 + V);
  float specular = pow(max(dot(N, H), 0.0), 40.0) * 0.55;
  float rim = pow(1.0 - max(dot(N, V), 0.0), 2.6);
  vec3 color = uColor * (0.16 + 0.84 * diffuse)
             + vec3(specular)
             + vec3(0.18, 0.48, 0.85) * rim * 0.85;
  fragColor = vec4(color, 1.0);
}
`
