/* Spring chains and midpoint curves adapted from dd/script.js. */
export function startCursorTrail() {
  const canvas = document.createElement("canvas");
  canvas.className = "cursor-trail";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  document.body.append(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let lines = [], x = 0, y = 0, frame = 0, lastMove = 0;

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    lines = [];
    ctx.clearRect(0, 0, innerWidth, innerHeight);
  }
  function resize() {
    clear();
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  function draw(now) {
    if (now - lastMove > 900) return clear();
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    ctx.globalCompositeOperation = "lighter";
    ctx.globalAlpha = Math.min(1, (900 - now + lastMove) / 300);
    lines.forEach((nodes, i) => {
      let spring = .39 + i * .008;
      nodes.forEach((n, j) => {
        const prev = nodes[j - 1];
        n.vx = .5 * (n.vx + ((prev?.x ?? x) - n.x) * spring + (prev?.vx ?? 0) * .25);
        n.vy = .5 * (n.vy + ((prev?.y ?? y) - n.y) * spring + (prev?.vy ?? 0) * .25);
        n.x += n.vx;
        n.y += n.vy;
        spring *= .98;
      });
      ctx.strokeStyle = i < 4 ? "rgba(121,193,255,.25)" : "rgba(255,157,98,.24)";
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(nodes[0].x, nodes[0].y);
      for (let j = 1; j < nodes.length - 1; j++) {
        const a = nodes[j], b = nodes[j + 1];
        ctx.quadraticCurveTo(a.x, a.y, (a.x+b.x)/2, (a.y+b.y)/2);
      }
      ctx.stroke();
    });
    frame = requestAnimationFrame(draw);
  }
  window.addEventListener("pointermove", e => {
    if (motion.matches || e.pointerType !== "mouse") return;
    x = e.clientX; y = e.clientY; lastMove = performance.now();
    if (!frame) {
      lines = Array.from({length: 9}, () => Array.from({length: 42}, () => ({x, y, vx: 0, vy: 0})));
      frame = requestAnimationFrame(draw);
    }
  }, {passive:true});
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("blur", clear);
  document.addEventListener("pointerleave", clear);
  document.addEventListener("visibilitychange", clear);
  motion.addEventListener("change", clear);
}
