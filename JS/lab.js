import "../CSS/lab.css";
import { startCursorTrail } from "./cursor-trail.js";
import projects from "./catalog.json";
const previews = ["rs", "beelo", "skyassist", "echoforge"].map(
  name => new URL(`../assets/models/${name}.webp`, import.meta.url).href,
);

const $ = (selector) => document.querySelector(selector);
const featured = ["Beelo", "SKYAssist", "EchoForge"].map((name) =>
  projects.find((project) => project.title === name),
);
const scenes = ["Introduction", ...featured.map((p) => p.title)];
const disciplines = [
  "Geospatial intelligence",
  "Offline retrieval",
  "Media automation",
];
const summaries = [
  "Explore how location, demand, and nearby competitors shape a business opportunity.",
  "Find answers to passenger questions in locally stored airline documents.",
  "Turn audio and timed lyrics into a video that can be reviewed before export.",
];
const preference = matchMedia("(prefers-reduced-motion: reduce)");
const state = {
  progress: 0,
  paused: preference.matches,
  radius: 0.5,
  beat: 0,
  fallback,
};
const hero = $(".hero"),
  intro = $(".intro"),
  original = intro.innerHTML,
  dialog = $("#panel");
const poster = $("#poster img");
const opening = $("#opening-shade");
const introAnchor = $("#intro");
const pageContent = document.querySelectorAll("header, main, footer, .skip");
let current = -1,
  pending = false;
hero.classList.add("enhanced");

function showChapter(index) {
  if (index === current) return;
  current = index;
  $("#prev").disabled = index === 0;
  $("#next").setAttribute("aria-label", index === featured.length ? "View all projects" : "Next chapter");
  for (const [i, b] of Array.from($("#stations").children).entries())
    b.setAttribute("aria-pressed", String(i + 1 === index));
  if (index === 0) intro.innerHTML = original;
  else {
    intro.innerHTML =
      '<p class="eyebrow"><i></i><span></span></p><h1></h1><p class="intro-copy"></p><button class="cta">Try the prototype <span aria-hidden="true">↗</span></button>';
    intro.querySelector(".eyebrow span").textContent = disciplines[index - 1];
    intro.querySelector("h1").textContent = scenes[index];
    intro.querySelector(".intro-copy").textContent = summaries[index - 1];
    intro.querySelector("button").onclick = () =>
      openProject(featured[index - 1]);
  }
  const number = String(index).padStart(2, "0");
  $(".fig-caption").hidden = index === 0;
  $("#fig").textContent = number;
  $("#count").textContent = index === 0 ? "Introduction" : number + " / 03";
  $("#model-name").textContent = scenes[index].toUpperCase();
  $("#stage").setAttribute(
    "aria-label",
    [
      "Beveled RS monogram with cream faces and copper edges",
      "Folded topographic map with a copper location pin and search radius",
      "Passenger jet with swept wings and blue engine nacelles",
      "Analog cassette with rotating tape reels",
    ][index],
  );
  poster.src = previews[index];
}
function travel() {
  return Math.max(1, hero.offsetHeight - $(".hero-grid").offsetHeight - introAnchor.offsetTop);
}
// Native snap stops also serve touch flings and keyboard scrolling.
const stops = Array.from({ length: featured.length + 2 }, () => {
  const marker = document.createElement("span");
  marker.className = "tour-stop";
  marker.setAttribute("aria-hidden", "true");
  hero.append(marker);
  return marker;
});
function chapterOffsets() {
  return [0, ...scenes.map((_, i) => introAnchor.offsetTop + travel() * i / featured.length)];
}
function positionStops() {
  chapterOffsets().forEach((y, i) => {
    stops[i].style.top = (y - 1) + "px"; // Account for the header border.
    stops[i].hidden = !introAnchor.offsetTop && i === 0;
  });
}
positionStops();
const layout = new ResizeObserver(positionStops);
layout.observe(hero);
layout.observe($(".hero-grid"));

// Bound each transition from its start so continuous wheel input can advance again.
let lockUntil = 0, direction = 0;
window.addEventListener("wheel", event => {
  if (event.ctrlKey || event.shiftKey || dialog.open || Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
  const now = performance.now();
  const step = Math.sign(event.deltaY);
  const offsets = chapterOffsets();
  const workTop = $("#work").getBoundingClientRect().top + scrollY - $("header").offsetHeight;
  if (scrollY > workTop + 2 || (scrollY >= workTop - 2 && event.deltaY > 0)) return;
  event.preventDefault();
  if (step === direction && now < lockUntil) return;
  const targets = [...offsets, workTop];
  const next = event.deltaY > 0 ? targets.find(y => y > scrollY + 2) : targets.reverse().find(y => y < scrollY - 2);
  if (next === undefined) return;
  direction = step;
  lockUntil = now + (preference.matches ? 100 : 480);
  window.scrollTo({ top: next, behavior: preference.matches ? "instant" : "smooth" });
}, { passive: false });
startCursorTrail(opening);
function sync() {
  pending = false;
  const distance = $("header").offsetHeight - hero.getBoundingClientRect().top;
  document.documentElement.classList.toggle("tour-snapping", $("#work").getBoundingClientRect().top > $("header").offsetHeight + 1);
  const reveal = introAnchor.offsetTop;
  const lift = reveal ? Math.min(1, Math.max(0, distance / reveal)) : 1;
  const covered = lift < 1;
  if (opening.hidden === covered) {
    opening.hidden = !covered;
    for (const element of pageContent) element.inert = covered;
  }
  if (covered) opening.style.transform = `translateY(-${lift * 100}%)`;
  const t = Math.min(1, Math.max(0, (distance - reveal) / travel()));
  // Hold each station long enough to read before moving to the next one.
  const segment = t * 3,
    base = Math.floor(segment),
    blend = Math.min(1, Math.max(0, (segment - base - 0.23) / 0.54));
  state.progress = base + blend * blend * (3 - 2 * blend);
  if (state.paused) state.progress = Math.round(state.progress);
  showChapter(Math.round(state.progress));
}
function queue() {
  if (!pending) {
    pending = true;
    requestAnimationFrame(sync);
  }
}
window.addEventListener("scroll", queue, { passive: true });
window.addEventListener("resize", queue);
function go(index) {
  window.scrollTo({
    top:
      hero.getBoundingClientRect().top +
      scrollY -
      $("header").offsetHeight +
      introAnchor.offsetTop +
      (travel() * index) / 3,
    behavior: "instant",
  });
  sync();
}
window.addEventListener("pageshow", sync);
$("#open-portfolio").onclick = () => {
  go(0);
  intro.querySelector("[data-start-tour]")?.focus({ preventScroll: true });
};
$("#prev").onclick = () => go(Math.max(0, current - 1));
intro.addEventListener("click", (event) => {
  if (event.target.closest("[data-start-tour]")) {
    event.preventDefault();
    go(1);
  }
});
$("#next").onclick = () => {
  if (current < featured.length) go(current + 1);
  else $("#work").scrollIntoView();
};
function motion() {
  const button = $("#pause");
  button.textContent = state.paused ? "▷" : "Ⅱ";
  button.setAttribute(
    "aria-label",
    state.paused ? "Enable automatic motion" : "Pause automatic motion",
  );
  queue();
}
$("#pause").onclick = () => {
  state.paused = !state.paused;
  motion();
};
preference.addEventListener("change", (e) => {
  state.paused = e.matches;
  motion();
});
function fallback() {
  $("#poster").hidden = false;
  $("#pause").hidden = true;
  $("#scene-status").textContent = "Model preview";
}
featured.forEach((project, i) => {
  const tab = button(project.title, "station", () => go(i + 1));
  tab.dataset.number = String(i + 1).padStart(2, "0");
  $("#stations").append(tab);
});
sync();
document.documentElement.classList.remove("opening-first-paint");
motion();
import("./scene.js")
  .then(({ createLab }) => {
    createLab($("#stage"), state);
    $("#poster").hidden = true;
    $("#scene-status").textContent = "Drag to rotate · Scroll to explore";
  })
  .catch(fallback);

function button(label, className, click) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = className;
  b.textContent = label;
  b.onclick = click;
  return b;
}
function link(label, href) {
  const a = document.createElement("a");
  a.textContent = label;
  a.href = href;
  a.className = "quiet";
  return a;
}
function node(tag, text, cls = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = cls;
  return el;
}
function openPanel(label) {
  $("#dialog-label").textContent = label;
  const body = $("#panel-body");
  body.replaceChildren();
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  return body;
}
function experiment(index) {
  const box = node("div", "", "experiment");
  box.append(node("p", "Interactive study · Sample data", "category"));
  const label = document.createElement("label"),
    output = document.createElement("output");
  if (index === 1) {
    label.textContent = "Ask the offline assistant";
    const select = document.createElement("select");
    const examples = [
      [
        "Where can I find my baggage allowance?",
        "Check the baggage allowance on your ticket. The local baggage guide explains how to find the applicable limit.",
        "Baggage guide",
      ],
      [
        "Where can I request a meal?",
        "Ask a member of the cabin crew about available meal options.",
        "In-flight services guide",
      ],
    ];
    examples.forEach(([q], i) => select.add(new Option(q, i)));
    const update = () => {
      const [, answer, source] = examples[Number(select.value)];
      output.textContent = answer + " · Sample source: " + source;
    };
    select.onchange = update;
    label.append(select);
    update();
  } else {
    const range = document.createElement("input");
    range.type = "range";
    range.min = "0";
    range.max = "100";
    range.value = "45";
    label.textContent =
      index === 0 ? "Explore the search radius" : "Scrub the lyric timeline";
    const update = () => {
      const n = Number(range.value) / 100;
      if (index === 0) {
        state.radius = n;
        const metres = 250 + Math.round(n * 1750);
        const nearby = [180, 480, 650, 1250, 1410, 1880].filter(
          (d) => d <= metres,
        ).length;
        output.textContent =
          metres + " m radius · " + nearby + " of 6 sample businesses in range";
      } else {
        state.beat = n;
        const lines = [
          "First light on the wire",
          "A signal through the static",
          "The room begins to glow",
          "One last frame of light",
        ];
        output.textContent =
          (n * 12).toFixed(1) +
          " s / 12 s · " +
          lines[Math.min(3, Math.floor(n * 4))];
      }
    };
    range.oninput = update;
    label.append(range);
    update();
  }
  box.append(label, output);
  return box;
}
function openProject(project) {
  const body = openPanel(project.category);
  body.append(
    node("h2", project.title),
    node("p", project.description),
    node("p", project.tags.join(" / "), "tags"),
  );
  const index = featured.indexOf(project);
  if (index >= 0) body.append(experiment(index));
  const actions = node("div", "", "dialog-actions");
  if (project.title === "RaghuOS Portfolio")
    actions.append(link("Open RaghuOS", "./raghuos.html"));
  if (project.title !== "Daily Grind Tracker")
    actions.append(link("View repository ↗", project.github));
  body.querySelector("h2").id = "project-title";
  body.append(actions);
}
const orderedProjects = [...featured, ...projects.filter(project => !featured.includes(project))];
for (const project of orderedProjects) {
  const index = featured.indexOf(project);
  const card = button("", "card", () => openProject(project));
  if (index >= 0) {
    const art = node("div", "", "art");
    const preview = new Image();
    preview.alt = "";
    preview.loading = "lazy";
    preview.src = previews[index + 1];
    art.append(preview);
    card.append(art);
  }
  const copy = node("div", "", "card-copy");
  copy.append(
    node("span", disciplines[index] ?? project.category.split(" / ")[0], "category"),
    node("h3", project.title),
    node("p", project.subtitle),
  );
  card.append(copy);
  $("#cards").append(card);
}
$("#close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog) {
    const r = dialog.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      dialog.close();
  }
};
