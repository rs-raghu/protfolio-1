// One spring chain, smoothed with the midpoint curves from dd/script.js.
export function startCursorTrail(shade) {
  const canvas = document.createElement("canvas");
  canvas.className = "cursor-trail";
  canvas.setAttribute("aria-hidden", "true");
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  shade.prepend(canvas);
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  let nodes = [], x = 0, y = 0, frame = 0, lastMove = 0;

  function clear() {
    cancelAnimationFrame(frame);
    frame = 0;
    nodes = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  function resize() {
    clear();
    const scale = Math.min(devicePixelRatio, 1.5);
    canvas.width = Math.round(innerWidth * scale);
    canvas.height = Math.round(innerHeight * scale);
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }
  function draw(now) {
    if (shade.hidden || now - lastMove > 900) return clear();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let spring = .43;
    nodes.forEach((node, index) => {
      const prev = nodes[index - 1];
      node.vx = .5 * (node.vx + ((prev?.x ?? x) - node.x) * spring + (prev?.vx ?? 0) * .25);
      node.vy = .5 * (node.vy + ((prev?.y ?? y) - node.y) * spring + (prev?.vy ?? 0) * .25);
      node.x += node.vx;
      node.y += node.vy;
      spring *= .98;
    });
    const head = nodes[0], tail = nodes.at(-1);
    const ice = ctx.createLinearGradient(head.x, head.y, tail.x, tail.y);
    ice.addColorStop(0, "#ffffff");
    ice.addColorStop(.45, "#bde9ff");
    ice.addColorStop(1, "rgba(75, 151, 255, .22)");
    ctx.strokeStyle = ice;
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.globalAlpha = Math.min(1, (900 - now + lastMove) / 300);
    ctx.beginPath();
    ctx.moveTo(head.x, head.y);
    for (let i = 1; i < nodes.length - 1; i++) {
      const a = nodes[i], b = nodes[i+1];
      ctx.quadraticCurveTo(a.x, a.y, (a.x+b.x)/2, (a.y+b.y)/2);
    }
    ctx.lineTo(tail.x, tail.y);
    ctx.stroke();
    frame = requestAnimationFrame(draw);
  }
  shade.addEventListener("pointermove", event => {
    if (motion.matches || event.pointerType !== "mouse") return;
    const rect = shade.getBoundingClientRect();
    x = event.clientX - rect.left;
    y = event.clientY - rect.top;
    lastMove = performance.now();
    if (!frame) {
      nodes = Array.from({length: 42}, () => ({x, y, vx: 0, vy: 0}));
      frame = requestAnimationFrame(draw);
    }
  }, {passive:true});
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("blur", clear);
  shade.addEventListener("pointerleave", clear);
  document.addEventListener("visibilitychange", clear);
  motion.addEventListener("change", clear);
}
