type Ctx = CanvasRenderingContext2D;
type Point = [number, number];
type Paint = string | CanvasGradient;
const { sin, cos, PI } = Math;
const turn = PI * 2,
  orange = "#ff791e",
  peach = "#ffe1b9",
  copper = "#ff904869",
  dark = "#100f12";

function gradient(c: Ctx, bright = false) {
  const g = c.createLinearGradient(-100, -130, 90, 130);
  const colors = bright
    ? ["#ffe7af", "#ff8d37", "#ff5800", "#ad2703"]
    : ["#46271e", "#201a1b", "#0b0b0f", "#31190e"];
  colors.forEach((color, i) => g.addColorStop(i / 3, color));
  return g;
}
function fill(c: Ctx, color: Paint, stroke?: Paint, width = 1.5) {
  c.fillStyle = color;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = width;
    c.stroke();
  }
}
function panel(
  c: Ctx,
  x: number,
  y: number,
  w: number,
  h: number,
  r = 12,
  color: Paint = gradient(c),
  edge: Paint = copper,
) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
  fill(c, color, edge);
}
function circle(
  c: Ctx,
  x: number,
  y: number,
  r: number,
  color: Paint,
  edge?: Paint,
) {
  c.beginPath();
  c.arc(x, y, r, 0, turn);
  fill(c, color, edge);
}
function path(c: Ctx, points: Point[], stroke: Paint, width = 2) {
  c.beginPath();
  for (const p of points) c.lineTo(...p);
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.stroke();
}
function halo(c: Ctx, x: number, y: number, size = 4) {
  const g = c.createRadialGradient(x, y, 0, x, y, size * 6);
  g.addColorStop(0, "#ffb145");
  g.addColorStop(0.22, "#ff60008c");
  g.addColorStop(1, "#ff480000");
  circle(c, x, y, size * 6, g);
  circle(c, x, y, size * 0.73, peach);
}
function cursor(c: Ctx, x: number, y: number) {
  c.save();
  c.translate(x, y);
  path(
    c,
    [
      [0, 0],
      [10, 41],
      [18, 28],
      [37, 26],
      [0, 0],
    ],
    peach,
    3,
  );
  fill(c, orange);
  c.restore();
}
function code(c: Ctx, t: number) {
  c.rotate(-0.12 + 0.04 * sin(t * 0.6));
  c.translate(0, 9 * sin(t));
  panel(c, -142, -138, 316, 222, 18, "#2d190eb0");
  panel(c, -162, -112, 324, 227, 18, gradient(c), "#ff904d");
  for (let i = 0; i < 3; i++)
    circle(c, -140 + i * 16, -93, 4, i ? copper : orange);
  path(
    c,
    [
      [-162, -76],
      [162, -76],
    ],
    copper,
    1,
  );
  for (let i = 0; i < 7; i++) {
    const x = -136 + (i % 3) * 16,
      y = -53 + i * 20;
    const length = 42 + ((i * 37) % 92);
    const m = 0.5 + 0.5 * sin(t * 2 - i * 0.83);
    path(
      c,
      [
        [x, y],
        [x + length * m, y],
      ],
      i % 3 ? "#e7cfbb" : "#ff812b",
      6,
    );
    path(
      c,
      [
        [x + length * m + 12, y],
        [x + length * m + 39, y],
      ],
      "#785343",
      6,
    );
  }
  c.translate(95, 82 + 10 * cos(t * 1.3));
  panel(c, -82, -56, 164, 112, 19, gradient(c, true), peach);
  for (const s of [-1, 1])
    path(
      c,
      [
        [s * 32, -19],
        [s * 52, 0],
        [s * 32, 19],
      ],
      dark,
      9,
    );
  path(
    c,
    [
      [9, -29],
      [-9, 29],
    ],
    dark,
    8,
  );
}
function chip(c: Ctx, t: number) {
  c.rotate(-0.12);
  for (let side = 0; side < 4; side++) {
    c.rotate(PI / 2);
    for (let j = -4; j <= 4; j++) {
      const x = j * 16,
        y = 167 + 30 * cos(j * 4 + side);
      const points: Point[] = [
        [x, 80],
        [x, 110],
        [x * 1.6, 110 + Math.abs(j) * 9.6],
        [x * 1.6, y + Math.abs(j) * 6],
      ];
      path(c, points, copper, 1.6);
      circle(c, ...points[3], 3, dark, orange);
      const k = ((t * 0.65 + j * 0.16 + side * 0.32 + 2) % 1) * 3,
        i = Math.floor(k);
      const a = points[i],
        b = points[i + 1];
      halo(
        c,
        a[0] + (b[0] - a[0]) * (k - i),
        a[1] + (b[1] - a[1]) * (k - i),
        2.5,
      );
    }
  }
  panel(c, -92, -92, 184, 184, 21, gradient(c), orange);
  panel(c, -73, -73, 146, 146, 13, gradient(c, true), peach);
  c.fillStyle = dark;
  c.textAlign = "center";
  c.font = "bold 76px sans-serif";
  c.fillText("AI", 0, 26);
}
function storefront(c: Ctx, t: number) {
  c.rotate(0.075);
  c.translate(0, 6 * cos(t));
  panel(c, -170, -125, 340, 240, 18, gradient(c), orange);
  for (let i = 0; i < 3; i++)
    circle(c, -148 + i * 14, -107, 3, i ? copper : orange);
  panel(c, -65, -113, 178, 12, 6, dark);
  for (let i = 0; i < 3; i++) {
    const x = -149 + i * 104;
    panel(c, x, -75, 90, 127, 8, "#ffdcc211");
    circle(c, x + 45, -24, 25, i === 1 ? orange : "#ad6a47");
    path(
      c,
      [
        [x + 17, 19],
        [x + 70, 19],
      ],
      peach,
      5,
    );
    path(
      c,
      [
        [x + 17, 34],
        [x + 44, 34],
      ],
      copper,
      4,
    );
  }
  panel(c, -145, 73, 94, 21, 10, orange);
  c.translate(86, 83 + 11 * sin(t * 1.5));
  c.rotate(-0.23);
  panel(c, -62, -51, 124, 123, 16, gradient(c, true), peach);
  c.beginPath();
  c.arc(0, -45, 29, PI, turn);
  c.lineWidth = 9;
  c.strokeStyle = peach;
  c.stroke();
  path(
    c,
    [
      [-24, 8],
      [-5, 27],
      [29, -9],
    ],
    dark,
    9,
  );
}
function phone(c: Ctx, t: number) {
  c.rotate(0.17 + 0.04 * sin(t));
  c.translate(0, 7 * cos(t));
  panel(c, -88, -180, 184, 368, 32, "#582715");
  panel(c, -96, -186, 184, 368, 32, "#141215", "#ffad6a");
  panel(c, -35, -173, 60, 12, 6, "black", "#373438");
  circle(c, -4, -64, 58, "#311f1b", copper);
  c.beginPath();
  c.arc(-4, -64, 47, -PI / 2, PI * 0.95 + 0.72 * sin(t * 1.8));
  c.strokeStyle = orange;
  c.lineWidth = 12;
  c.stroke();
  path(
    c,
    [
      [-24, -64],
      [-9, -49],
      [15, -78],
    ],
    peach,
    6,
  );
  for (let i = 0; i < 3; i++)
    panel(c, -76, 16 + i * 43, 144, 33, 8, "#ffffff0e", "#ffffff18");
  path(
    c,
    [
      [-30, 165],
      [22, 165],
    ],
    peach,
    4,
  );
  for (const s of [-1, 1]) {
    c.save();
    c.translate(101 * s, 27 - 70 * s + 9 * sin(t * 1.4 + s));
    c.rotate(-0.19);
    panel(c, -65, -25, 130, 50, 13, gradient(c), orange);
    circle(c, -41, 0, 12, orange);
    path(
      c,
      [
        [-17, -6],
        [42, -6],
      ],
      peach,
      4,
    );
    path(
      c,
      [
        [-17, 6],
        [23, 6],
      ],
      copper,
      4,
    );
    c.restore();
  }
}
function layers(c: Ctx, t: number) {
  for (let i = 0; i < 3; i++) {
    const y = (1 - i) * (92 + 15 * sin(t * 1.3));
    c.save();
    c.translate(0, y);
    const tile: Point[] = [
      [-166, 0],
      [0, -79],
      [166, 0],
      [0, 79],
      [-166, 0],
    ];
    for (const dz of [16, 0]) {
      const edge = tile.map(([x, v]): Point => [x, v + dz]);
      path(c, edge, orange, 3);
      fill(c, dz ? "#60250e" : i === 1 ? gradient(c, true) : gradient(c));
    }
    for (const sign of [-1, 1])
      for (let n = -2; n <= 2; n++) {
        const x = sign * 83 + n * 27;
        path(
          c,
          [
            [x, -39 + n * 13 * sign],
            [x - sign * 166, 39 + n * 13 * sign],
          ],
          "#ffca9857",
          1,
        );
      }
    halo(c, 0, 0, 7);
    c.restore();
  }
}
function design(c: Ctx, t: number) {
  c.rotate(-0.13);
  for (let i = 0; i < 3; i++) {
    c.save();
    c.translate(37 * i - 39, -65);
    c.rotate(i * 0.35 - 0.38 + 0.09 * sin(t + i));
    panel(
      c,
      -51,
      -111,
      106,
      174,
      14,
      ["#49281f", "#ffaf62", "#ff6513"][i],
      peach,
    );
    circle(c, 0, 28, 9, dark);
    c.restore();
  }
  const p: Point = [-165, 87],
    q: Point = [-65, -61 + 30 * sin(t)],
    r: Point = [55, 213 + 26 * cos(t)],
    s: Point = [155, 24];
  for (const [a, b] of [
    [p, q],
    [r, s],
  ]) {
    path(c, [a, b], "#ffab62", 1.5);
    circle(c, ...b, 6, orange);
    panel(c, a[0] - 6, a[1] - 6, 12, 12, 1, dark, peach);
  }
  c.beginPath();
  c.moveTo(...p);
  c.bezierCurveTo(...q, ...r, ...s);
  c.strokeStyle = peach;
  c.lineWidth = 5;
  c.stroke();
  const u = 0.5 + 0.44 * sin(t * 0.95),
    v = 1 - u;
  const at = (i: number) =>
    v ** 3 * p[i] + 3 * u * v * v * q[i] + 3 * u * u * v * r[i] + u ** 3 * s[i];
  halo(c, at(0), at(1), 8);
  cursor(c, at(0), at(1));
}
function cloud(c: Ctx, t: number) {
  for (let i = 0; i < 3; i++) {
    const y = 145 - i * 35;
    panel(c, -112, y - 19, 224, 32, 8, gradient(c), copper);
    for (let j = 0; j < 5; j++)
      circle(
        c,
        -94 + j * 13,
        y - 3,
        3,
        sin(t * 4 + i + j) > 0 ? orange : "#634233",
      );
    path(
      c,
      [
        [45, y - 3],
        [96, y - 3],
      ],
      "#ffa561",
      3,
    );
  }
  for (const x of [-77, 0, 77]) {
    path(
      c,
      [
        [x, 55],
        [x, -46],
      ],
      copper,
      2,
    );
    halo(c, x, 55 - ((t * 53 + x + 100) % 100), 5);
  }
  c.translate(0, 8 * sin(t));
  c.beginPath();
  c.moveTo(-103, 4);
  c.bezierCurveTo(-196, 4, -187, -118, -102, -114);
  c.bezierCurveTo(-78, -219, 73, -209, 88, -99);
  c.bezierCurveTo(185, -115, 192, 4, 108, 4);
  c.closePath();
  fill(c, gradient(c), orange, 3);
  c.translate(0, 8 * cos(t * 2));
  path(
    c,
    [
      [0, -38],
      [0, -121],
    ],
    orange,
    14,
  );
  path(
    c,
    [
      [-36, -86],
      [0, -122],
      [36, -86],
    ],
    orange,
    14,
  );
}
function growth(c: Ctx, t: number) {
  for (let i = 0; i < 6; i++) {
    const x = i * 56 - 159,
      h = 42 + i * 35 + 17 * sin(t * 1.6 - i);
    path(
      c,
      [
        [x, 145],
        [x, -173],
      ],
      "#ffb76a24",
      1,
    );
    panel(
      c,
      x,
      144 - h,
      39,
      h,
      6,
      i === 5 ? gradient(c, true) : gradient(c),
      orange,
    );
  }
  const pts: Point[] = [
    [-174, 49],
    [-91, -35],
    [-38, -13],
    [33, -100],
    [85, -82],
    [163, -166],
  ];
  path(c, pts, peach, 5);
  path(
    c,
    [
      [123, -166],
      [163, -166],
      [163, -126],
    ],
    peach,
    5,
  );
  const f = (t * 1.5) % 5,
    i = Math.floor(f),
    a = pts[i],
    b = pts[i + 1];
  halo(c, a[0] + (f - i) * (b[0] - a[0]), a[1] + (f - i) * (b[1] - a[1]), 9);
}
function people(c: Ctx, t: number) {
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3 + t * 0.14,
      x = 160 * cos(a),
      y = 160 * sin(a);
    path(
      c,
      [
        [0, 0],
        [x, y],
      ],
      copper,
      1.5,
    );
    const m = (t * 0.55 + i / 6) % 1;
    halo(c, x * m, y * m, 4);
    c.save();
    c.translate(x, y);
    circle(c, 0, 0, 39, gradient(c), copper);
    circle(c, 0, -9, 10, peach);
    panel(c, -18, 5, 36, 16, 8, orange);
    c.restore();
  }
  circle(c, 0, 0, 78, gradient(c), orange);
  circle(c, 0, -21, 21, peach);
  panel(c, -39, 9, 78, 33, 16, gradient(c, true));
  circle(c, 53, 46, 24, orange, peach);
  path(
    c,
    [
      [42, 46],
      [50, 54],
      [65, 38],
    ],
    dark,
    5,
  );
}
function launch(c: Ctx, t: number) {
  c.rotate(0.65);
  c.translate(0, 9 * sin(t * 1.6));
  for (let i = 0; i < 22; i++) {
    const x = 42 * sin(i * 17),
      y = 72 + ((i * 33 + t * 92) % 126);
    path(
      c,
      [
        [x, y],
        [x, y + 14],
      ],
      copper,
      2,
    );
  }
  for (const s of [-1, 1]) {
    path(
      c,
      [
        [0, -49],
        [s * 86, 43],
        [s * 91, 112],
        [0, 45],
      ],
      orange,
      2,
    );
    fill(c, "#b74513");
  }
  c.beginPath();
  c.moveTo(-43, 71);
  c.quadraticCurveTo(-93, -65, 0, -179);
  c.quadraticCurveTo(93, -65, 43, 71);
  c.closePath();
  fill(c, gradient(c), orange, 3);
  circle(c, 0, -50, 29, gradient(c, true), peach);
  path(
    c,
    [
      [-23, 80],
      [0, 160 + 16 * cos(t * 11)],
      [23, 80],
    ],
    orange,
    2,
  );
  fill(c, peach);
  halo(c, 0, 99, 11);
}
function calendar(c: Ctx, t: number) {
  c.rotate(-0.1);
  panel(c, -151, -119, 302, 255, 24, gradient(c), orange);
  panel(c, -151, -120, 302, 59, 15, gradient(c, true));
  for (const x of [-95, 95]) panel(c, x - 8, -147, 16, 52, 7, dark, peach);
  for (let i = 0; i < 15; i++)
    panel(
      c,
      (i % 5) * 54 - 124,
      Math.floor(i / 5) * 53 - 37,
      33,
      30,
      7,
      i === 6 ? orange : "#47332c",
    );
  c.translate(99, 85);
  circle(c, 0, 0, 81, dark, orange);
  circle(c, 0, 0, 70, gradient(c), copper);
  path(
    c,
    [
      [0, -46],
      [0, 0],
      [29, 15],
    ],
    peach,
    6,
  );
  path(
    c,
    [
      [0, 0],
      [62 * sin(t), -62 * cos(t)],
    ],
    orange,
    3,
  );
  circle(c, 0, 0, 6, orange);
}
export const illustrations = {
  code,
  chip,
  storefront,
  phone,
  layers,
  design,
  cloud,
  growth,
  people,
  launch,
  calendar,
};
