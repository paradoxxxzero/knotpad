const cross3 = (a, b) => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
];
const dot3 = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm3 = (v) => {
  const l = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / l, v[1] / l, v[2] / l];
};
const rotateAround = (v, axis, angle) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  const cr = cross3(axis, v);
  const d = dot3(axis, v) * (1 - c);
  return [
    v[0] * c + cr[0] * s + axis[0] * d,
    v[1] * c + cr[1] * s + axis[1] * d,
    v[2] * c + cr[2] * s + axis[2] * d,
  ];
};

/** Build a tube mesh around each closed 3D polyline using parallel transport. */
export function buildTube(
  curves,
  radius = 0.09,
  radialSegments = 14,
  curveColors = null,
) {
  const positions = [];
  const normals = [];
  const vertexColors = [];
  const indices = [];
  const wireIndices = [];
  let vertexBase = 0;

  for (let ci = 0; ci < curves.length; ci++) {
    const curve = curves[ci];
    const n = curve.length;
    if (n < 3) continue;
    const colors = curveColors?.[ci] ?? null;
    const tangents = curve.map((_, i) =>
      norm3([
        curve[(i + 1) % n][0] - curve[(i - 1 + n) % n][0],
        curve[(i + 1) % n][1] - curve[(i - 1 + n) % n][1],
        curve[(i + 1) % n][2] - curve[(i - 1 + n) % n][2],
      ]),
    );

    const transport = (normal, from, to) => {
      const axis = cross3(tangents[from], tangents[to]);
      const axisLen = Math.hypot(...axis);
      if (axisLen > 1e-8) {
        const angle = Math.acos(
          Math.max(-1, Math.min(1, dot3(tangents[from], tangents[to]))),
        );
        normal = rotateAround(
          normal,
          axis.map((v) => v / axisLen),
          angle,
        );
      }
      const d = dot3(normal, tangents[to]);
      return norm3([
        normal[0] - tangents[to][0] * d,
        normal[1] - tangents[to][1] * d,
        normal[2] - tangents[to][2] * d,
      ]);
    };

    const candidate = cross3(tangents[0], [0, 0, 1]);
    const initial = norm3(
      Math.hypot(...candidate) > 0.1
        ? candidate
        : cross3(tangents[0], [0, 1, 0]),
    );

    // First pass: measure the frame's holonomy around the closed loop.
    let probe = initial;
    for (let i = 1; i < n; i++) probe = transport(probe, i - 1, i);
    const firstT = tangents[0];
    let wrapped = transport(probe, n - 1, 0);
    const twist = Math.atan2(
      dot3(cross3(wrapped, initial), firstT),
      dot3(wrapped, initial),
    );

    // Second pass: spread the opposite twist evenly over every step. Applying
    // it during transport (rather than afterwards) makes the last ring line up
    // exactly with the first, removing the visible seam.
    const frames = [[initial.slice(), cross3(tangents[0], initial)]];
    let normal = initial;
    for (let i = 1; i < n; i++) {
      normal = transport(normal, i - 1, i);
      normal = rotateAround(normal, tangents[i], twist / n);
      normal = norm3([
        normal[0] - tangents[i][0] * dot3(normal, tangents[i]),
        normal[1] - tangents[i][1] * dot3(normal, tangents[i]),
        normal[2] - tangents[i][2] * dot3(normal, tangents[i]),
      ]);
      frames.push([normal.slice(), cross3(tangents[i], normal)]);
    }

    for (let i = 0; i < n; i++) {
      const center = curve[i];
      const [N, B] = frames[i];
      const c = colors?.[i];
      for (let j = 0; j < radialSegments; j++) {
        const theta = (j / radialSegments) * Math.PI * 2;
        const nx = N[0] * Math.cos(theta) + B[0] * Math.sin(theta);
        const ny = N[1] * Math.cos(theta) + B[1] * Math.sin(theta);
        const nz = N[2] * Math.cos(theta) + B[2] * Math.sin(theta);
        positions.push(
          center[0] + nx * radius,
          center[1] + ny * radius,
          center[2] + nz * radius,
        );
        normals.push(nx, ny, nz);
        if (curveColors)
          vertexColors.push(c ? c[0] : 1, c ? c[1] : 1, c ? c[2] : 1);
      }
    }

    for (let i = 0; i < n; i++) {
      const next = (i + 1) % n;
      for (let j = 0; j < radialSegments; j++) {
        const j2 = (j + 1) % radialSegments;
        const a = vertexBase + i * radialSegments + j;
        const b = vertexBase + i * radialSegments + j2;
        const c = vertexBase + next * radialSegments + j;
        const d = vertexBase + next * radialSegments + j2;
        indices.push(a, c, b, b, c, d);
        if (j % 3 !== 0) wireIndices.push(a, b, b, c);
      }
    }
    vertexBase += n * radialSegments;
  }

  return {
    positions: new Float32Array(positions),
    normals: new Float32Array(normals),
    indices: new Uint32Array(indices),
    wireIndices: new Uint32Array(wireIndices),
    colors: curveColors ? new Float32Array(vertexColors) : null,
  };
}
