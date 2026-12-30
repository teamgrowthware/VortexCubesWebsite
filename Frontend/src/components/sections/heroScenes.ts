import { illustrations } from "./serviceScenes";
export type Scene =
  | keyof typeof illustrations
  | "cubes"
  | "network"
  | "work"
  | "tech"
  | "globe"
  | "trails"
  | "wave"
  | "vortex";
type Ctx = CanvasRenderingContext2D;
type Point = [number, number];
type Vertex = [number, number, number];
const { sin, cos, PI, hypot } = Math;
const tau = PI * 2;
const sequence = (n: number) => Array.from({ length: n }, (_, i) => i);
const noise = (n: number) => Math.abs(sin(n * 77.13 + 0.14) * 43758.54) % 1;

function line(c: Ctx, points: Point[], color: string, width = 1) {
  c.beginPath();
  for (const [x, y] of points) c.lineTo(x, y);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
function dot(c: Ctx, x: number, y: number, r: number, color: string) {
  c.beginPath();
  c.arc(x, y, r, 0, tau);
  c.fillStyle = color;
  c.fill();
}
function flare(c: Ctx, x: number, y: number, r: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, "#ffc47f");
  g.addColorStop(0.09, "#ff741fc9");
  g.addColorStop(0.35, "#ff550038");
  g.addColorStop(1, "#ff4a0000");
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
function orbit(c: Ctx, t: number, r: number, tilt: number, squash: number) {
  c.save();
  c.rotate(tilt);
  c.beginPath();
  c.ellipse(0, 0, r, r * squash, 0, 0, tau);
  c.strokeStyle = "#ffac693d";
  c.lineWidth = 0.85;
  c.stroke();
  flare(c, r * cos(t), r * squash * sin(t), 13);
  c.restore();
}
// Rotate the model in 3D, then project its faces in depth order.
function rotate([x, y, z]: Vertex, a: number, b: number): Vertex {
  const depth = z * cos(a) - x * sin(a);
  return [
    x * cos(a) + z * sin(a),
    y * cos(b) - depth * sin(b),
    y * sin(b) + depth * cos(b),
  ];
}
const corners = sequence(8).map(
  (i) => [i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1] as Vertex,
);
const faces = [
  [0, 2, 6, 4],
  [1, 5, 7, 3],
  [0, 4, 5, 1],
  [2, 3, 7, 6],
  [0, 1, 3, 2],
  [4, 6, 7, 5],
];
function cube(
  c: Ctx,
  center: Vertex,
  size: number,
  a: number,
  b: number,
  hot: boolean,
) {
  const points = corners.map((v) => {
    const [x, y, z] = rotate(v, a, b);
    const scale = 1100 / (1100 - center[2] - z * size);
    return [
      (center[0] + size * x) * scale,
      (center[1] + size * y) * scale,
      center[2] + z * size,
    ] as Vertex;
  });
  const order = faces
    .map((ids, index) => ({
      index,
      ids,
      z: ids.reduce((sum, i) => sum + points[i][2], 0),
    }))
    .sort((a, b) => a.z - b.z);
  for (const { ids, index } of order) {
    const [p, q, r] = ids.map((i) => points[i]);
    if ((q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]) > 0)
      continue;
    const top = index === 2;
    const grad = c.createLinearGradient(p[0], p[1], r[0], r[1]);
    const tones = hot
      ? top
        ? ["#ffe2ad", "#ff8b2e", "#ff5c00"]
        : index === 5
          ? ["#ffb357", "#ff6b09", "#e74400"]
          : ["#ff842b", "#c33400", "#661804"]
      : top
        ? ["#806152", "#342d2c", "#171619"]
        : index === 5
          ? ["#452416", "#181417", "#08080b"]
          : ["#241819", "#09090ce8", "#5f2816"];
    tones.forEach((color, i) => grad.addColorStop(i / 2, color));
    c.beginPath();
    for (const id of ids) c.lineTo(points[id][0], points[id][1]);
    c.closePath();
    c.fillStyle = grad;
    c.fill();
    c.lineJoin = "round";
    c.lineWidth = hot ? 1.6 : 1;
    c.strokeStyle = hot ? "#ffd195" : top ? "#ffb575b0" : "#ff7728b0";
    c.stroke();
  }
}
function cubes(c: Ctx, t: number, x: number, y: number) {
  orbit(c, t * 0.32, 229, -0.45, 0.4);
  orbit(c, 3 - t * 0.23, 215, 0.63, 0.61);
  const a = -0.72 + 0.19 * sin(t * 0.34) + x * 0.24,
    b = -0.48 + 0.08 * cos(t * 0.5) + y * 0.13;
  c.translate(0, 7 * sin(t * 0.85));
  const blocks = sequence(27)
    .map((i) => {
      const v: Vertex = [
        (i % 3) - 1,
        (Math.floor(i / 3) % 3) - 1,
        Math.floor(i / 9) - 1,
      ];
      const gap = 71 + 5 * sin(t * 0.83) + (i === 18 || i === 8 ? 18 : 0);
      return {
        center: rotate(v.map((n) => n * gap) as Vertex, a, b),
        hot: [4, 13, 14, 22, 18].includes(i),
      };
    })
    .sort((a, b) => a.center[2] - b.center[2]);
  for (const block of blocks) cube(c, block.center, 30, a, b, block.hot);
  for (const [i, [u, v, s]] of [
    [-196, -92, 12],
    [132, -167, 11],
    [183, 104, 15],
    [-151, 148, 9],
  ].entries()) {
    cube(
      c,
      [u, v + 10 * sin(i + t), 0],
      s,
      t * 0.24 + i,
      -0.42,
      i === 1 || i === 3,
    );
  }
}
function network(c: Ctx, t: number, x: number, y: number, small: boolean) {
  const nodes = sequence(small ? 56 : 92).map((i) => {
    const a = i * 2.39996;
    const r = 195 * Math.sqrt(noise(i));
    return [
      r * cos(a + t * 0.06) + 16 * sin(i + t * 0.6) + x * r * 0.12,
      r * sin(a + t * 0.06) + 15 * cos(i + t * 0.7) + y * r * 0.1,
    ] as Point;
  });
  for (const [i, p] of nodes.entries()) {
    for (let j = 0; j < i; j++) {
      const q = nodes[j],
        d = hypot(p[0] - q[0], p[1] - q[1]);
      if (d > 88) continue;
      line(c, [p, q], "rgba(255,132,54," + 0.65 * (1 - d / 88) + ")");
      if ((i + j) % 27 === 1) {
        const m = (t * 0.38 + noise(i)) % 1;
        flare(c, p[0] + (q[0] - p[0]) * m, p[1] + (q[1] - p[1]) * m, 10);
      }
    }
    if (i % 6 === 0) flare(c, ...p, 22);
    dot(c, ...p, i % 6 === 0 ? 3.3 : 1.7, i % 6 === 0 ? "#ffdeab" : "#ff7b25");
  }
}
function tech(c: Ctx, t: number) {
  orbit(c, t * 0.4, 173, 0, 1);
  orbit(c, -t * 0.23, 203, 0.2, 1);
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3,
      r = 173 * ((t * 0.33 + i * 0.39) % 1);
    line(
      c,
      [
        [0, 0],
        [173 * cos(a), 173 * sin(a)],
      ],
      "#ff873b70",
      1.4,
    );
    flare(c, r * cos(a), r * sin(a), 14);
  }
}
function wave(c: Ctx, t: number, x: number, y: number, small: boolean) {
  c.rotate(-0.24);
  for (let row = 0; row <= 28; row += small ? 2 : 1) {
    const depth = row / 28;
    const points: Point[] = [];
    for (let u = -265; u <= 265; u += small ? 10 : 7) {
      const height =
        sin(u * 0.017 + depth * 3 + t * 0.78 + x) * 57 +
        cos(u * 0.009 - depth * 2 + t * 0.4) * 36;
      const v = height + (depth - 0.5) * 116 + y * 19;
      points.push([u, v]);
      dot(
        c,
        u,
        v,
        1.1 + 0.6 * sin(depth * 3),
        row % 8 === 0 ? "#ffd7a6" : "#ff7929",
      );
    }
    line(c, points, "#ff7c2735", 0.7);
  }
}
function trails(c: Ctx, t: number) {
  c.rotate(-0.32);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 17; i++) {
      const phase = i * 0.045;
      const path: Point[] = sequence(121).map((j) => {
        const a = (tau * j) / 120;
        return [
          195 * cos(a + phase * 0.14),
          sign * sin(2 * a + phase - 0.36) * (68 + 2 * i) +
            sin(t * 0.7 + phase * 2 + a) * 10,
        ];
      });
      line(c, path, sign === 1 ? "#ff721f68" : "#ffd7ad42", 0.9);
      if (i % 4 === 0) {
        const at = Math.floor(
          (t * (15 + i * 0.28) + i * 31 + (sign + 1) * 22) % 120,
        );
        flare(c, ...path[at], i === 8 ? 23 : 12);
      }
    }
  }
  flare(c, 0, 0, 38);
}
function vortex(c: Ctx, t: number, small: boolean) {
  c.rotate(-0.46);
  c.scale(1, 0.78);
  for (let i = 0; i < 64; i += small ? 2 : 1) {
    const path: Point[] = [];
    for (let j = 0; j < 75; j++) {
      const r = 38 + j * j * 0.04;
      const angle =
        t * 0.27 +
        (i * tau) / 64 +
        Math.log(r) * 1.76 +
        0.16 * sin(i * 0.49 + t * 0.56);
      path.push([r * cos(angle), r * sin(angle)]);
    }
    line(c, path, i % 6 ? "#ff722942" : "#ffa25fba", i % 6 ? 0.85 : 1.35);
    if (i % 4 === 0)
      flare(c, ...path[74 - Math.floor((t * 16 + i * 7) % 75)], 12);
  }
  c.beginPath();
  c.arc(0, 0, 38, 0, tau);
  c.strokeStyle = "#ffb875";
  c.lineWidth = 2;
  c.shadowColor = "#ff5b00";
  c.shadowBlur = 18;
  c.stroke();
}
export function drawScene(
  c: Ctx,
  scene: Scene,
  t: number,
  x: number,
  y: number,
  small: boolean,
) {
  c.save();
  for (let i = 0; i < (small ? 60 : 125); i++) {
    const u = 500 * noise(i) - 250,
      v = 500 * noise(i + 130) - 250;
    dot(
      c,
      u + sin(t * 0.27 + i) * 8,
      v + cos(t * 0.22 + i) * 7,
      i % 7 === 0 ? 1.35 : 0.72,
      i % 4 ? "#ff8a3c82" : "#ffe8c895",
    );
  }
  if (scene !== "tech") c.translate(x * 8, y * 7);
  switch (scene) {
    case "cubes":
      cubes(c, t, x, y);
      break;
    case "network":
      network(c, t, x, y, small);
      break;
    case "tech":
      tech(c, t);
      break;
    case "work":
      orbit(c, t * 0.28, 230, -0.43, 0.73);
      break;
    case "globe":
      globe(c, t, x);
      break;
    case "trails":
      trails(c, t);
      break;
    case "wave":
      wave(c, t, x, y, small);
      break;
    case "vortex":
      vortex(c, t, small);
      break;
    default:
      c.lineJoin = "round";
      c.lineCap = "round";
      illustrations[scene](c, t);
  }
  c.restore();
}

// Latitude/longitude graticule, with luminous paths above the sphere.
function globe(c: Ctx, t: number, x: number) {
  const radius = 168;
  const angle = t * 0.095 + x * 0.32;
  c.rotate(-0.22);
  orbit(c, t * 0.41, 224, -0.21, 0.46);
  const shade = c.createRadialGradient(-66, -86, 5, 0, 0, radius);
  shade.addColorStop(0, "#613016");
  shade.addColorStop(0.56, "#241711");
  shade.addColorStop(0.96, "#110d0d");
  shade.addColorStop(1, "#692609");
  c.fillStyle = shade;
  c.beginPath();
  c.arc(0, 0, radius, 0, tau);
  c.fill();
  c.strokeStyle = "#ff8a42";
  c.lineWidth = 1.15;
  c.stroke();
  const sphere = (a: number, b: number): Vertex =>
    rotate([cos(b) * sin(a), sin(b), cos(b) * cos(a)], angle, -0.28);
  const project = (v: Vertex): Point => [v[0] * radius, v[1] * radius];
  for (let i = -6; i <= 6; i++) {
    const parallel: Point[] = [];
    const meridian: Point[] = [];
    for (let j = -45; j <= 45; j++) {
      const a = sphere((j * PI) / 90 - angle, (i * PI) / 14);
      const b = sphere((i * PI) / 12 - angle, (j * PI) / 90);
      parallel.push(project(a));
      meridian.push(project(b));
    }
    line(c, parallel, "#ffa45838", 0.8);
    line(c, meridian, "#ffa45838", 0.8);
  }
  for (let i = 0; i < 2400; i++) {
    const a = i * 2.39996,
      b = Math.asin(1 - (2 * (i + 0.5)) / 2400);
    const v = sphere(a, b);
    if (v[2] < 0) continue;
    const bright =
      sin(4 * a + sin(b * 7)) +
      cos(7 * b + cos(a * 5)) +
      sin(13 * a + 8 * b) * 0.54;
    dot(
      c,
      ...project(v),
      0.65 + v[2] * 0.96,
      bright > 0.18 ? "#ffab59" : "#ff792343",
    );
  }
  for (let i = 0; i < 7; i++) {
    const a = sphere(i * 2.4, -0.88 + noise(i + 8) * 1.6),
      b = sphere(i * 2.4 + 1.32, 0.78 - noise(i + 18) * 1.5);
    const path: Point[] = [];
    for (let j = 0; j <= 50; j++) {
      const m = j / 50;
      const p = a.map((v, k) => v * (1 - m) + b[k] * m);
      const s = (1 + 0.27 * sin(m * PI)) / hypot(...p);
      const u = p[0] * s,
        v = p[1] * s;
      if (p[2] < 0 && hypot(u, v) < 1) continue;
      path.push([u * radius, v * radius]);
    }
    if (path.length < 2) continue;
    line(c, path, "#ffac58b0", 1.25);
    const at = Math.floor(((t * 0.28 + noise(i)) % 1) * path.length);
    flare(c, ...path[at], 16);
    if (a[2] > 0) flare(c, ...project(a), 21);
    if (b[2] > 0) flare(c, ...project(b), 19);
  }
}
