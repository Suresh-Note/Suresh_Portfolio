// Sample a parametric surface once, then rotate and project it in the browser.
const { sin, cos, PI, sqrt } = Math;
const tau = PI * 2;
const rows = 86;
const cols = 178;

function sample(shape: number, u: number, v: number) {
  const a = u * tau;
  const b = v * PI;
  let x = sin(b) * cos(a);
  let y = cos(b);
  let z = sin(b) * sin(a);
  if (shape === 0) {
    const r = 180 + 18 * sin(4*x + 3*y) * cos(4*z) + 11 * sin(5*y - 3*z) + 6 * cos(8*x + y);
    x *= r;
    y *= r;
    z *= r;
  } else if (shape === 1) {
    const w = 2*b + 3*a;
    const r = 140 + 55 * cos(w);
    x = r * cos(a);
    y = 60 * sin(w) + 29 * cos(a*3);
    z = r * sin(a);
  } else {
    x = 385 * (u - 0.5);
    z = 340 * (v - 0.5);
    y = 52 * sin(2*a + b) * cos(b*2) + 30 * sin(4*b - a);
  }
  return { x, y, z, px: 0, py: 0, depth: 0 };
}

function createField(shape: number) {
  let seed = 76;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const points = Array.from({length: cols * rows}, (_, i) =>
    sample(shape, i % cols / cols, (Math.floor(i / cols) + 0.5) / rows));
  const nodes = Array.from({length: 670}, () => {
    const point = sample(shape, random(), shape ? random() : Math.acos(2 * random() - 1) / PI);
    const scale = 1 + random() ** 4 * 0.32;
    point.x *= scale;
    point.y *= scale;
    point.z *= scale;
    return point;
  });
  // Connect neighbors in 3D so the edges remain stable as the camera moves.
  const edges: [typeof nodes[number], typeof nodes[number]][] = [];
  nodes.forEach((p, i) => {
    for (let j = 0; j < i; j++) {
      const q = nodes[j];
      if ((p.x-q.x)**2 + (p.y-q.y)**2 + (p.z-q.z)**2 < 1850) edges.push([p, q]);
    }
  });
  const dust = Array.from({length: 1100}, () => {
    const a = random()*tau;
    const r = 160 + random() * 140;
    return {x: r*cos(a), y: r*sin(a), size: random() ** 3 * 1.9 + 0.4, opacity: (300-r)/190};
  });
  return { points, nodes, edges, dust, all: points.concat(nodes) };
}

const fields = new Map<number, ReturnType<typeof createField>>();

export function drawField(ctx: CanvasRenderingContext2D, shape: number, time: number, light: boolean) {
  if (!fields.has(shape)) fields.set(shape, createField(shape));
  const { points, nodes, edges, dust, all } = fields.get(shape)!;
  const unit = ctx.canvas.width / 600;
  ctx.setTransform(unit, 0, 0, unit, unit * 300, unit * 300);
  ctx.clearRect(-300, -300, 600, 600);
  ctx.globalCompositeOperation = light ? "source-over" : "lighter";
  const turn = time + 0.38;
  const tilt = shape === 0 ? 0.48 + 0.28 * sin(time) : 0.68 + 0.18 * sin(time);
  const c = cos(turn), s = sin(turn), ct = cos(tilt), st = sin(tilt);
  for (const p of all) {
    const x = p.x*c + p.z*s;
    const z = p.z*c - p.x*s;
    const y = p.y*ct + z*st;
    const depth = z*ct - p.y*st;
    const perspective = 880 / (880 - depth);
    p.px = (0.94*x - 0.34*y) * perspective;
    p.py = (0.34*x + 0.94*y) * perspective;
    p.depth = depth;
  }

  ctx.fillStyle = light ? "#404040" : "#dadada";
  for (const p of dust) {
    ctx.globalAlpha = p.opacity * (0.65 + 0.34 * sin(p.x + time*6));
    ctx.fillRect(p.x, p.y, p.size, p.size);
  }

  // Alternate silver highlights and graphite shadows across the rotating mesh.
  const colors = ctx.createLinearGradient(-168, -100, 165, 120);
  colors.addColorStop(0, light ? "#101010" : "#eee");
  colors.addColorStop(0.42, light ? "#464646" : "#808080");
  colors.addColorStop(0.72, light ? "#222" : "#9c9c9c");
  colors.addColorStop(1, light ? "#000" : "#fff");
  ctx.fillStyle = ctx.strokeStyle = colors;
  ctx.lineWidth = 0.58;
  ctx.globalAlpha = light ? 0.23 : 0.32;
  ctx.beginPath();
  for (const [p, q] of edges) {
    ctx.moveTo(p.px, p.py);
    ctx.lineTo(q.px, q.py);
  }
  ctx.stroke();

  // Draw bright ridges where a surface turns away from the camera.
  for (let i = 0; i < points.length; i++) {
    const p = points[i];
    const q = points[i+1] ?? p;
    const d = sqrt((p.px-q.px)**2 + (p.py-q.py)**2);
    const intensity = Math.min(1, 0.22 + d * 0.1 + 0.18 * sin(i * 0.07));
    const size = (p.depth > 0 ? 1.65 : 1.23) * intensity + 0.42;
    ctx.globalAlpha = (p.depth > 0 ? 0.92 : 0.41) * intensity;
    ctx.fillRect(p.px, p.py, size, size);
  }
  ctx.globalAlpha = 1;
  for (let i = 0; i < nodes.length; i++) {
    const p = nodes[i];
    const r = i % 13 === 0 ? 2.65 : i % 4 === 0 ? 1.66 : 0.96;
    if (r > 2) {
      const halo = ctx.createRadialGradient(p.px, p.py, 0, p.px, p.py, 15);
      halo.addColorStop(0, light ? "#00000050" : "#ffffffaa");
      halo.addColorStop(1, light ? "#00000000" : "#ffffff00");
      ctx.fillStyle = halo;
      ctx.fillRect(p.px-15, p.py-15, 30, 30);
    }
    ctx.fillStyle = light ? "#000" : r > 1.6 ? "#fff" : "#c4c4c4";
    ctx.beginPath();
    ctx.arc(p.px, p.py, r, 0, tau);
    ctx.fill();
  }
}
