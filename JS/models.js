import * as T from "three";

const metal = (color, metalness = 0.5, roughness = 0.32) =>
  new T.MeshStandardMaterial({ color, metalness, roughness });
const ink = metal(0x252b2b),
  silver = metal(0xcdd3c8),
  copper = metal(0xff8041);
const cream = metal(0xe4dfcd, 0.25),
  blue = metal(0x558ab4),
  coral = metal(0xc85135);

function place(parent, geometry, material, x = 0, y = 0, z = 0) {
  const mesh = new T.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  parent.add(mesh);
  return mesh;
}
function relief(shape, depth, bevel = 0.025) {
  return new T.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: bevel,
    bevelSize: bevel,
    bevelSegments: 3,
    curveSegments: 28,
  });
}
function rounded(x, y, w, h, r) {
  const path = new T.Shape();
  path.moveTo(x + r, y);
  path.lineTo(x + w - r, y);
  path.quadraticCurveTo(x + w, y, x + w, y + r);
  path.lineTo(x + w, y + h - r);
  path.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  path.lineTo(x + r, y + h);
  path.quadraticCurveTo(x, y + h, x, y + h - r);
  path.lineTo(x, y + r);
  path.quadraticCurveTo(x, y, x + r, y);
  return path;
}
function polygon(points) {
  const shape = new T.Shape(points.map(([x, y]) => new T.Vector2(x, y)));
  shape.closePath();
  return shape;
}
function ellipse(parent, material, position, size) {
  const m = place(
    parent,
    new T.SphereGeometry(1, 32, 18),
    material,
    ...position,
  );
  m.scale.set(...size);
  return m;
}
function monogram(group) {
  const r = new T.Shape();
  r.moveTo(0, 0);
  r.lineTo(0, 1.72);
  r.lineTo(0.68, 1.72);
  r.bezierCurveTo(1.41, 1.72, 1.49, 0.86, 0.95, 0.66);
  r.lineTo(1.4, 0);
  r.lineTo(0.93, 0);
  r.lineTo(0.52, 0.59);
  r.lineTo(0.38, 0.59);
  r.lineTo(0.38, 0);
  r.closePath();
  const counter = new T.Path();
  counter.moveTo(0.38, 1.36);
  counter.lineTo(0.38, 0.94);
  counter.lineTo(0.68, 0.94);
  counter.bezierCurveTo(0.99, 0.94, 0.99, 1.36, 0.68, 1.36);
  counter.closePath();
  r.holes.push(counter);
  const s = new T.Shape();
  s.moveTo(1.28, 1.51);
  s.bezierCurveTo(0.83, 1.89, 0.04, 1.78, 0.04, 1.19);
  s.bezierCurveTo(0.04, 0.65, 1.02, 0.72, 0.96, 0.38);
  s.bezierCurveTo(0.92, 0.19, 0.45, 0.23, 0.18, 0.49);
  s.lineTo(-0.03, 0.19);
  s.bezierCurveTo(0.42, -0.19, 1.32, -0.12, 1.35, 0.47);
  s.bezierCurveTo(1.39, 1.04, 0.39, 0.99, 0.42, 1.26);
  s.bezierCurveTo(0.46, 1.48, 0.87, 1.44, 1.08, 1.24);
  s.closePath();
  for (const [shape, x] of [
    [r, -1.49],
    [s, 0.02],
  ]) {
    const body = place(
      group,
      relief(shape, 0.34),
      [cream, copper],
      x,
      -0.86,
      -0.17,
    );
    body.geometry.applyMatrix4(new T.Matrix4().makeShear(0, 0, 0.1, 0, 0, 0));
    const back = place(group, body.geometry, ink, x, -0.89, -0.26);
    back.renderOrder = -1;
  }
  group.rotation.z = -0.07;
}

function mapTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = 768;
  canvas.height = 512;
  const c = canvas.getContext("2d"),
    image = c.createImageData(768, 512);
  const shades = [
    [43, 64, 91],
    [57, 83, 113],
    [73, 102, 133],
    [97, 126, 153],
    [126, 150, 175],
    [152, 174, 192],
  ];
  for (let y = 0; y < 512; y++)
    for (let x = 0; x < 768; x++) {
      const height =
        (Math.sin(x * 0.009 + y * 0.004) +
          0.7 * Math.cos(y * 0.017 - x * 0.006) +
          0.4 * Math.sin(x * 0.025 + y * 0.009) +
          2.1) /
        4.2;
      const band = height * 17,
        color = shades[Math.min(5, Math.max(0, Math.floor(height * 6)))];
      const shade = band % 1 < 0.09 ? 0.66 : 1,
        i = (y * 768 + x) * 4;
      for (let k = 0; k < 3; k++) image.data[i + k] = color[k] * shade;
      image.data[i + 3] = 255;
    }
  c.putImageData(image, 0, 0);
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(0, 390);
  c.bezierCurveTo(170, 115, 240, 480, 432, 255);
  c.bezierCurveTo(548, 105, 600, 275, 768, 55);
  c.strokeStyle = "#536783";
  c.lineWidth = 16;
  c.stroke();
  c.strokeStyle = "#e7e2d5";
  c.lineWidth = 7;
  c.stroke();
  const tex = new T.CanvasTexture(canvas);
  tex.colorSpace = T.SRGBColorSpace;
  return tex;
}
function foldedMap(group) {
  const sheet = new T.PlaneGeometry(2.85, 1.95, 4, 1);
  const pos = sheet.attributes.position;
  for (let i = 0; i < pos.count; i++) pos.setZ(i, (i % 5) % 2 === 0 ? 0 : 0.25);
  sheet.computeVertexNormals();
  const terrain = place(
    group,
    sheet,
    new T.MeshStandardMaterial({
      map: mapTexture(),
      side: T.DoubleSide,
      roughness: 0.84,
    }),
    0,
    -0.55,
    0,
  );
  terrain.rotation.x = -1.05;
  const pin = new T.Shape();
  pin.moveTo(0, -0.57);
  pin.bezierCurveTo(-0.12, -0.35, -0.47, 0.01, -0.47, 0.3);
  pin.absarc(0, 0.3, 0.47, Math.PI, 0, true);
  pin.bezierCurveTo(0.47, 0.04, 0.16, -0.35, 0, -0.57);
  const hole = new T.Path();
  hole.absarc(0, 0.3, 0.19, 0, Math.PI * 2, false);
  pin.holes.push(hole);
  place(group, relief(pin, 0.14), copper, 0.12, 0.39, 0.06);
  const ring = place(
    group,
    new T.TorusGeometry(0.46, 0.017, 8, 64),
    cream,
    0.12,
    -0.19,
    0.12,
  );
  ring.rotation.x = terrain.rotation.x;
  return ring;
}
function airplane(group) {
  const plane = new T.Group();
  group.add(plane);
  // Nose points along local +X. Wings and tail are solid swept airfoils.
  ellipse(plane, cream, [0, 0, 0], [1.62, 0.23, 0.25]);
  ellipse(plane, ink, [1.1, 0.125, 0], [0.28, 0.105, 0.215]);
  for (const side of [-1, 1]) {
    function foil(points, y, material) {
      const g = relief(
        polygon(points.map(([x, z]) => [x, -side * z])),
        0.055,
        0.018,
      );
      g.rotateX(-Math.PI / 2);
      place(plane, g, material, 0, y, 0);
    }
    foil(
      [
        [0.49, 0.16],
        [-0.5, 1.48],
        [-0.79, 1.5],
        [-0.35, 0.16],
      ],
      -0.055,
      silver,
    );
    foil(
      [
        [-0.94, 0.12],
        [-1.46, 0.68],
        [-1.59, 0.66],
        [-1.32, 0.12],
      ],
      0.06,
      blue,
    );
    ellipse(plane, blue, [0.04, -0.19, side * 0.7], [0.35, 0.13, 0.14]);
    ellipse(plane, ink, [0.31, -0.19, side * 0.7], [0.08, 0.096, 0.1]);
    for (let i = 0; i < 9; i++) {
      const x = -0.84 + i * 0.19;
      const z = 0.25 * Math.sqrt(1 - (x / 1.62) ** 2 - (0.064 / 0.23) ** 2);
      ellipse(plane, ink, [x, 0.064, side * z], [0.046, 0.048, 0.018]);
    }
  }
  place(
    plane,
    relief(
      polygon([
        [-1.53, 0.11],
        [-1.43, 0.78],
        [-1.25, 0.79],
        [-0.93, 0.11],
      ]),
      0.06,
    ),
    blue,
    0,
    0,
    -0.03,
  );
  plane.rotation.set(0.11, -0.38, 0.14);
}
function cassette(group) {
  const body = rounded(-1.38, -0.85, 2.76, 1.7, 0.14);
  place(group, relief(body, 0.29, 0.045), ink, 0, 0, -0.19);
  place(
    group,
    relief(rounded(-1.26, -0.37, 2.52, 1.08, 0.09), 0.025),
    cream,
    0,
    0,
    0.13,
  );
  for (const [y, h, m] of [
    [0.56, 0.055, coral],
    [0.47, 0.047, copper],
    [0.39, 0.035, coral],
  ])
    place(group, new T.BoxGeometry(2.27, h, 0.025), m, 0, y, 0.184);
  place(
    group,
    relief(rounded(-0.95, -0.22, 1.9, 0.5, 0.21), 0.02),
    ink,
    0,
    0,
    0.18,
  );
  const reels = [];
  for (const x of [-0.64, 0.64]) {
    const spool = new T.Group();
    group.add(spool);
    spool.position.set(x, 0.034, 0.236);
    place(spool, new T.TorusGeometry(0.158, 0.042, 12, 40), silver);
    for (let i = 0; i < 6; i++) {
      const a = (i * Math.PI) / 3;
      const tooth = place(
        spool,
        new T.BoxGeometry(0.066, 0.07, 0.04),
        cream,
        0.13 * Math.sin(a),
        0.13 * Math.cos(a),
        0,
      );
      tooth.rotation.z = -a;
    }
    reels.push(spool);
  }
  place(group, new T.BoxGeometry(0.52, 0.16, 0.025), copper, 0, 0.034, 0.216);
  place(
    group,
    relief(
      polygon([
        [-0.9, -0.81],
        [0.9, -0.81],
        [0.76, -0.52],
        [-0.76, -0.52],
      ]),
      0.025,
    ),
    silver,
    0,
    0,
    0.135,
  );
  for (const x of [-1.19, 1.19])
    for (const y of [-0.68, 0.63]) {
      place(
        group,
        new T.CylinderGeometry(0.044, 0.044, 0.025, 16),
        silver,
        x,
        y,
        0.185,
      ).rotation.x = Math.PI / 2;
    }
  for (const x of [-0.6, -0.31, 0.31, 0.6])
    ellipse(group, ink, [x, -0.7, 0.168], [0.056, 0.056, 0.02]);
  group.rotation.z = -0.12;
  return reels;
}
export function buildModels(groups) {
  monogram(groups[0]);
  const radius = foldedMap(groups[1]);
  airplane(groups[2]);
  const reels = cassette(groups[3]);
  return (state, time) => {
    radius.scale.setScalar(0.7 + state.radius * 0.7);
    for (const reel of reels)
      reel.rotation.z = -time * 0.45 - state.beat * Math.PI * 4;
  };
}
