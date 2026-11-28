/*
  QUICK EDIT GUIDE
  1. Change background: replace assets/background.jpg OR edit portfolioConfig.backgroundImage.
  2. Add projects: add objects inside portfolioConfig.projects. Add as many as you want.
  3. Change icons: use emoji: "🧠" OR image: "assets/icons/my-icon.png".
  4. Change bottom links/icons: edit portfolioConfig.links and portfolioConfig.dockIcons.
  5. Add GitHub for a project: use github: "https://github.com/yourname/repo-name".
*/

const portfolioConfig = {
  backgroundImage: null, // Replaced with CSS animated fluid gradient

  links: {
    email: "mailto:raghuneshram@gmail.com?subject=Portfolio%20Contact",
    github: "https://github.com/rsr-v0x",
    leetcode: "https://leetcode.com/", // replace with your LeetCode profile URL
    resume: "assets/resume/resume.pdf",
  },

  dockIcons: {
    about: { icon: "assets/icons/about.jpeg" },
    notes: { icon: "assets/icons/notes.jpeg" },
    message: { icon: "assets/icons/message.jpeg" },
    github: { icon: "assets/icons/github.jpeg" },
    leetcode: { icon: "assets/icons/leetcode.jpeg" },
    resume: { icon: "assets/icons/resume.jpeg" },

    // Emoji examples:
    // about: { emoji: "👤" },
    // notes: { emoji: "📝" },
    // message: { emoji: "✉️" },
    // github: { emoji: "GH" },
    // leetcode: { emoji: "LC" },
    // resume: { emoji: "📄" },
  },

  projectLayout: {
    draggable: true,
    savePositions: true,
    showDragHint: true,
  },

  projects: [
    {
      title: "Beelo",
      subtitle: "Business location intelligence",
      category: "Geospatial Analytics / Full-Stack AI",
      emoji: "🗺️",
      position: { x: 12, y: 12 },
      description:
        "A map-based platform for evaluating business locations. It scores competitors, demand signals, and market gaps within a selected radius, then uses retrieved evidence to explain its recommendations.",
      tags: ["FastAPI", "Next.js", "PostGIS", "Redis", "MapLibre", "RAG"],
      github: "https://github.com/rs-raghu/beelo",
      links: [],
    },

    {
      title: "SKYAssist",
      subtitle: "Offline passenger support assistant",
      category: "Local AI / Retrieval-Augmented Generation",
      emoji: "✈️",
      position: { x: 35, y: 12 },
      description:
        "An offline assistant that answers passenger questions from locally stored airline guidance. It retrieves relevant passages with FAISS, generates answers using a local Ollama model, and shows source references for passengers to check.",
      tags: ["Python", "Streamlit", "LangChain", "FAISS", "Ollama", "RAG"],
      github: "https://github.com/rs-raghu/SkyAssist",
      links: [],
    },

    {
      title: "FlowState",
      subtitle: "Offline Android workflow builder",
      category: "Android / Workflow Automation",
      emoji: "🔀",
      position: { x: 58, y: 12 },
      description:
        "An offline-first Android app for building personal automations with visual blocks. A native interpreter runs workflows on-device, and a simulator lets users step through branches, inspect variables, and preview effects.",
      tags: ["Kotlin", "Jetpack Compose", "Blockly", "Android"],
      github: "https://github.com/rs-raghu/FlowState",
      links: [],
    },

    {
      title: "EchoForge",
      subtitle: "AI lyric-video automation",
      category: "AI Automation / Media Engineering",
      emoji: "🎬",
      position: { x: 81, y: 12 },
      description:
        "A media pipeline for sourcing songs, validating assets, synchronizing lyrics, rendering videos, and preparing YouTube uploads. Retry-safe stages and status tracking support reruns, and a custom web editor lets reviewers adjust lyric timing and layout before export.",
      tags: [
        "Python",
        "FastAPI",
        "SQLite",
        "FFmpeg",
      ],
      github: "https://github.com/rs-raghu/EchoForge",
      links: [],
    },

    {
      title: "RFID Lecture Recorder",
      subtitle: "IoT AI transcription system",
      category: "IoT / AI Automation / Embedded Systems",
      emoji: "🎙️",
      position: { x: 12, y: 34 },
      description:
        "An ESP32 RFID-controlled recording system where authorized RFID cards start and stop lecture recording through a Flask server. Recordings are saved, transcribed with Whisper, and summarized with Gemini.",
      tags: [
        "ESP32",
        "Arduino C++",
        "RFID",
        "Flask",
        "Python",
        "Whisper",
        "Gemini",
      ],
      github: "https://github.com/rs-raghu/Lectro-AI",
      links: [],
    },

    {
      title: "Neural Debris Removal",
      subtitle: "Computer vision baseline",
      category: "Computer Vision / Kaggle / Model Unlearning",
      emoji: "🛰️",
      position: { x: 35, y: 34 },
      description:
        "A Detectron2 and RetinaNet notebook baseline for a model-unlearning challenge, including poisoned model loading, empty-label fine-tuning, 16-bit image handling, inference, and submission generation.",
      tags: [
        "Python",
        "Detectron2",
        "RetinaNet",
        "OpenCV",
        "NumPy",
        "Object Detection",
      ],
      github: "https://github.com/rsraghu2528/neural-debris-removal",
      links: [],
    },

    {
      title: "Autonomous Tractor",
      subtitle: "RL-based navigation simulator",
      category: "Robotics / AI & ML / Reinforcement Learning",
      emoji: "🚜",
      position: { x: 58, y: 34 },
      description:
        "A 2D autonomous agricultural tractor simulation with Ackermann steering, Pure Pursuit expert control, imitation learning, SAC reinforcement learning, obstacle detection, custom path drawing, and live Pygame visualization.",
      tags: [
        "Python",
        "Pygame",
        "PyTorch",
        "Gymnasium",
        "Stable-Baselines3",
        "SAC",
      ],
      github: "https://github.com/rs-raghu/Autonomus-Navigation",
      links: [],
    },

    {
      title: "Coconut Layout Optimizer",
      subtitle: "Plantation planning tool",
      category: "Web Tools / Agricultural Planning",
      emoji: "🥥",
      position: { x: 81, y: 34 },
      description:
        "A browser-based canvas tool for planning coconut plantation layouts with map upload, scale calibration, boundary drawing, obstacle marking, layout generation, spacing controls, rotation, and pattern selection.",
      tags: ["HTML", "CSS", "JavaScript", "Canvas API", "Agriculture"],
      github: "https://github.com/rs-raghu/coconut-fam",
      links: [],
    },

    {
      title: "Fitness Planner",
      subtitle: "Full-stack fitness platform",
      category: "Full-Stack Development / Web Applications",
      emoji: "🏋️",
      position: { x: 12, y: 56 },
      description:
        "A full-stack fitness planner with authentication, workout logs, meal logs, goals, exercise pools, food pools, and PostgreSQL-backed user tracking.",
      tags: [
        "React",
        "Node.js",
        "Express",
        "PostgreSQL",
        "Sequelize",
        "JWT",
        "bcrypt",
      ],
      github: "https://github.com/rs-raghu/ramp",
      links: [],
    },

    {
      title: "Disk Scheduling Simulator",
      subtitle: "OS algorithm visualizer",
      category: "Systems Coursework / Educational Tools",
      emoji: "💽",
      position: { x: 35, y: 56 },
      description:
        "An interactive browser simulator for disk scheduling algorithms with animated disk trace visualization, step controls, seek-time statistics, graphs, and PDF export.",
      tags: [
        "HTML",
        "CSS",
        "JavaScript",
        "Canvas API",
        "FCFS",
        "SSTF",
        "SCAN",
      ],
      github: "https://github.com/rs-raghu/OS-Disk-Scheduling-Simulator",
      links: [],
    },

    {
      title: "Aether-AI",
      subtitle: "AI Figma design generator",
      category: "AI Tooling / Design Engineering",
      emoji: "🎨",
      position: { x: 58, y: 56 },
      description:
        "A Gemini-powered Figma plugin prototype that converts natural-language project descriptions into design-system tokens such as colors, typography, and spacing, then creates reusable Figma styles.",
      tags: [
        "TypeScript",
        "JavaScript",
        "Figma Plugin API",
        "Gemini API",
        "Node.js",
      ],
      github: "https://github.com/rs-raghu/Aether-AI",
      links: [],
    },

    {
      title: "GitHub Profile README",
      subtitle: "Developer identity page",
      category: "Profile / Portfolio Support",
      emoji: "👨‍💻",
      position: { x: 81, y: 56 },
      description:
        "A GitHub profile repository for presenting developer identity, public links, technical interests, and project highlights.",
      tags: ["Markdown", "GitHub", "Profile README", "Developer Branding"],
      github: "https://github.com/rs-raghu/rs-raghu",
      links: [],
    },

    {
      title: "BirdCLEF 2026",
      subtitle: "Bioacoustic ML pipeline",
      category: "Deep Learning / Audio ML / Kaggle",
      emoji: "🐦",
      position: { x: 12, y: 78 },
      description:
        "A Kaggle-oriented bird sound classification pipeline for multi-label bioacoustic prediction over soundscape windows, using SED attention pooling, multi-backbone modeling, TTA, calibration, and ensembling.",
      tags: [
        "Python",
        "PyTorch",
        "Audio ML",
        "EfficientNetV2",
        "ConvNeXt",
        "TTA",
      ],
      github: "https://github.com/rsraghu2528/birdclef-2026",
      links: [],
    },

    {
      title: "Daily Grind Tracker",
      subtitle: "Personal OS dashboard",
      category: "Frontend Engineering / Productivity Tools",
      emoji: "📊",
      position: { x: 35, y: 78 },
      description:
        "A React and TypeScript personal productivity dashboard for tracking daily execution, study topics, project tasks, fitness routines, hydration, sleep, meditation, streaks, and focused work through a Pomodoro timer.",
      tags: [
        "React",
        "TypeScript",
        "Vite",
        "Tailwind",
        "LocalStorage",
        "Recharts",
      ],
      github: "https://github.com/rs-raghu/daily-grind-tracker",
      links: [],
    },

    {
      title: "RaghuOS Portfolio",
      subtitle: "Interactive glass portfolio",
      category: "Portfolio / Frontend Development",
      emoji: "🖥️",
      position: { x: 58, y: 78 },
      description:
        "A desktop-inspired glassmorphism portfolio with draggable project icons, bottom dock shortcuts, project detail panels, background customization, GitHub links, and saved icon positions through localStorage.",
      tags: [
        "HTML",
        "CSS",
        "JavaScript",
        "Glassmorphism",
        "LocalStorage",
      ],
      github: "https://github.com/rs-raghu/protfolio-1",
      links: [],
    },
  ],
};

const projectSpace = document.querySelector("[data-project-space]");
const background = document.querySelector("[data-background]");
const panels = Array.from(document.querySelectorAll("[data-panel]"));
const projectPanel = document.querySelector('[data-panel="project"]');

const projectTitle = document.querySelector("[data-project-title]");
const projectSubtitle = document.querySelector("[data-project-subtitle]");
const projectCategory = document.querySelector("[data-project-category]");
const projectDescription = document.querySelector("[data-project-description]");
const projectIcon = document.querySelector("[data-project-icon]");
const projectTags = document.querySelector("[data-project-tags]");
const projectActions = document.querySelector("[data-project-actions]");

function iconMarkup(item, className = "project-icon") {
  if (item.icon) {
    return `<span class="${className}"><img src="${item.icon}" alt="" /></span>`;
  }

  return `<span class="${className}" aria-hidden="true">${item.emoji || "✦"}</span>`;
}

function dockIconMarkup(key) {
  const item = portfolioConfig.dockIcons?.[key] || {};

  if (item.icon) {
    return `<span class="dock-icon"><img src="${item.icon}" alt="" /></span>`;
  }

  return `<span class="dock-icon" aria-hidden="true">${item.emoji || "•"}</span>`;
}

function getSavedPositions() {
  try {
    return JSON.parse(localStorage.getItem("raghuos-project-positions") || "{}");
  } catch {
    return {};
  }
}

function saveProjectPosition(title, position) {
  if (!portfolioConfig.projectLayout?.savePositions) return;

  const saved = getSavedPositions();
  saved[title] = position;
  localStorage.setItem("raghuos-project-positions", JSON.stringify(saved));
}

function getProjectPosition(project, index) {
  const saved = getSavedPositions()[project.title];
  return saved || project.position || autoPosition(index);
}

function autoPosition(index) {
  const cols = 6;
  const rows = 4;
  const col = index % cols;
  const row = Math.floor(index / cols);
  
  return {
    x: (col + 0.5) * (100 / cols),
    y: (row + 0.5) * (100 / rows),
  };
}

function renderProjects() {
  if (!projectSpace) return;

  projectSpace.innerHTML = "";

  portfolioConfig.projects.forEach((project, index) => {
    const position = getProjectPosition(project, index);

    const button = document.createElement("button");
    button.className = "project-app";
    button.type = "button";
    button.dataset.projectTitle = project.title;
    button.style.setProperty("--x", `${position.x}%`);
    button.style.setProperty("--y", `${position.y}%`);

    button.innerHTML = `
      ${iconMarkup(project)}
      <strong>${project.title}</strong>
      ${portfolioConfig.projectLayout?.showDragHint
        ? '<span class="drag-hint">drag to move</span>'
        : ""
      }
    `;

    button.addEventListener("click", (event) => {
      if (button.dataset.wasDragged === "true") {
        event.preventDefault();
        button.dataset.wasDragged = "false";
        return;
      }

      openProject(project, button);
    });

    makeProjectDraggable(button, project);
    projectSpace.appendChild(button);
  });
}

function makeProjectDraggable(button, project) {
  if (!portfolioConfig.projectLayout?.draggable) return;

  let drag = null;

  button.addEventListener("pointerdown", (event) => {
    if (window.matchMedia("(max-width: 860px)").matches) return;

    const spaceRect = projectSpace.getBoundingClientRect();
    const currentLeft = button.offsetLeft;
    const currentTop = button.offsetTop;

    drag = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startY: event.clientY,
      offsetX: event.clientX - (spaceRect.left + currentLeft),
      offsetY: event.clientY - (spaceRect.top + currentTop),
      moved: false,
    };

    button.setPointerCapture(event.pointerId);
  });

  button.addEventListener("pointermove", (event) => {
    if (!drag || drag.pointerId !== event.pointerId) return;

    const distance = Math.hypot(
      event.clientX - drag.startX,
      event.clientY - drag.startY
    );

    if (distance > 5) drag.moved = true;
    if (!drag.moved) return;

    const rect = projectSpace.getBoundingClientRect();

    const x = ((event.clientX - rect.left - drag.offsetX) / rect.width) * 100;
    const y = ((event.clientY - rect.top - drag.offsetY) / rect.height) * 100;

    const next = {
      x: Math.max(7, Math.min(93, x)),
      y: Math.max(7, Math.min(88, y)),
    };

    button.classList.add("is-dragging");
    button.style.setProperty("--x", `${next.x}%`);
    button.style.setProperty("--y", `${next.y}%`);
    button.dataset.currentX = String(next.x);
    button.dataset.currentY = String(next.y);
  });

  function stopDrag(event) {
    if (!drag || drag.pointerId !== event.pointerId) return;

    button.classList.remove("is-dragging");

    if (drag.moved) {
      button.dataset.wasDragged = "true";

      const currentX = Number(button.dataset.currentX || 50);
      const currentY = Number(button.dataset.currentY || 50);
      
      const cols = 6;
      const rows = 4;
      const col = Math.max(0, Math.min(cols - 1, Math.floor(currentX / (100 / cols))));
      const row = Math.max(0, Math.min(rows - 1, Math.floor(currentY / (100 / rows))));
      
      const snapped = {
        x: (col + 0.5) * (100 / cols),
        y: (row + 0.5) * (100 / rows),
      };

      button.style.setProperty("--x", `${snapped.x}%`);
      button.style.setProperty("--y", `${snapped.y}%`);
      button.style.transition = "left 300ms cubic-bezier(0.16, 1, 0.3, 1), top 300ms cubic-bezier(0.16, 1, 0.3, 1), transform 180ms ease, filter 180ms ease";
      
      setTimeout(() => {
        button.style.transition = "";
      }, 300);

      saveProjectPosition(project.title, snapped);

      window.setTimeout(() => {
        button.dataset.wasDragged = "false";
      }, 0);
    }

    drag = null;
  }

  button.addEventListener("pointerup", stopDrag);
  button.addEventListener("pointercancel", stopDrag);
}

function createActionButton(label, url) {
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.textContent = label;

  if (url && !url.startsWith("#")) {
    anchor.target = "_blank";
    anchor.rel = "noreferrer";
  }

  return anchor;
}

function openProject(project, triggerElement = null) {
  closePanels();

  if (!projectPanel) return;

  if (triggerElement) {
    const rect = triggerElement.getBoundingClientRect();
    projectPanel.style.setProperty("--origin-x", `${rect.left}px`);
    projectPanel.style.setProperty("--origin-y", `${rect.top}px`);
    projectPanel.style.setProperty("--origin-w", `${rect.width}px`);
    projectPanel.style.setProperty("--origin-h", `${rect.height}px`);
  } else {
    projectPanel.style.removeProperty("--origin-x");
    projectPanel.style.removeProperty("--origin-y");
  }

  triggerIslandNotification("📂", `Opening: ${project.title}`);

  projectTitle.textContent = project.title;
  projectCategory.textContent = project.category || "Project";
  projectDescription.textContent = project.description || "";

  projectSubtitle.innerHTML = "";

  const subtitleText = document.createElement("span");
  subtitleText.textContent = project.subtitle || "";
  projectSubtitle.appendChild(subtitleText);

  if (project.github) {
    const githubLink = document.createElement("a");
    githubLink.href = project.github;
    githubLink.textContent = "GitHub";
    githubLink.target = "_blank";
    githubLink.rel = "noreferrer";
    githubLink.className = "project-subtitle-link";
    projectSubtitle.appendChild(githubLink);
  }

  projectIcon.innerHTML = project.icon
    ? `<img src="${project.icon}" alt="" />`
    : project.emoji || "✦";

  projectTags.innerHTML = "";
  (project.tags || []).forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    projectTags.appendChild(span);
  });

  projectActions.innerHTML = "";

  (project.links || []).forEach((link) => {
    if (!link.label || !link.url) return;
    if (link.label.toLowerCase() === "github") return;

    projectActions.appendChild(createActionButton(link.label, link.url));
  });

  projectPanel.classList.add("is-open");
}

function closePanels() {
  panels.forEach((panel) => panel.classList.remove("is-open"));
  document.querySelectorAll("[data-dock-item]").forEach((item) => {
    item.classList.remove("is-active");
  });
}

function openPanel(name, triggerElement = null) {
  closePanels();

  const panel = document.querySelector(`[data-panel="${name}"]`);
  if (panel) {
    if (triggerElement) {
      const rect = triggerElement.getBoundingClientRect();
      panel.style.setProperty("--origin-x", `${rect.left}px`);
      panel.style.setProperty("--origin-y", `${rect.top}px`);
      panel.style.setProperty("--origin-w", `${rect.width}px`);
      panel.style.setProperty("--origin-h", `${rect.height}px`);
    } else {
      panel.style.removeProperty("--origin-x");
      panel.style.removeProperty("--origin-y");
    }
    panel.classList.add("is-open");
    const labelMap = { about: "About Me", notes: "Notes", contact: "Contact Info" };
    triggerIslandNotification("👤", `Opening: ${labelMap[name] || name}`);

    // Set dock item active dot
    const dockKey = name === "contact" ? "message" : name;
    const dockItem = document.querySelector(`[data-dock-item="${dockKey}"]`);
    if (dockItem) dockItem.classList.add("is-active");
  }
}

function applyConfig() {
  // Background is now handled purely by CSS animations (fluid gradient)

  const messageLink = document.querySelector("[data-message-link]");
  const githubLink = document.querySelector("[data-github-link]");
  const leetcodeLink = document.querySelector("[data-leetcode-link]");
  const resumeLink = document.querySelector("[data-resume-link]");

  if (messageLink) messageLink.href = portfolioConfig.links.email;
  if (githubLink) githubLink.href = portfolioConfig.links.github;
  if (leetcodeLink) leetcodeLink.href = portfolioConfig.links.leetcode;
  if (resumeLink) resumeLink.href = portfolioConfig.links.resume;

  document.querySelectorAll("[data-dock-item]").forEach((item) => {
    const key = item.dataset.dockItem;
    const label = item.textContent.trim();

    item.innerHTML = `
      ${dockIconMarkup(key)}
      <span class="sr-only">${label}</span>
    `;
  });
}

function setupPanelButtons() {
  document.querySelectorAll("[data-open-panel]").forEach((button) => {
    button.addEventListener("click", () => openPanel(button.dataset.openPanel, button));
  });

  document.querySelectorAll("[data-close-panel]").forEach((button) => {
    button.addEventListener("click", closePanels);
  });
}

function setupNotesTabs() {
  document.querySelectorAll("[data-note-tab]").forEach((tab) => {
    tab.addEventListener("click", () => {
      const noteName = tab.dataset.noteTab;

      document.querySelectorAll("[data-note-tab]").forEach((item) => {
        item.classList.toggle("is-active", item.dataset.noteTab === noteName);
      });

      document.querySelectorAll("[data-note-page]").forEach((page) => {
        page.classList.toggle("is-active", page.dataset.notePage === noteName);
      });
    });
  });
}

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closePanels();
});

let islandTimeout = null;

function triggerIslandNotification(icon, text) {
  const island = document.querySelector("[data-dynamic-island]");
  const content = document.querySelector(".island-content");
  if (!island || !content) return;

  const iconEl = island.querySelector(".island-icon");
  const textEl = island.querySelector(".island-text");

  if (iconEl) iconEl.textContent = icon;
  if (textEl) textEl.textContent = text;

  island.classList.add("is-expanded");

  if (islandTimeout) clearTimeout(islandTimeout);
  islandTimeout = setTimeout(() => {
    island.classList.remove("is-expanded");
  }, 3200);
}

function setupDockLinkNotifications() {
  const messageLink = document.querySelector("[data-message-link]");
  const githubLink = document.querySelector("[data-github-link]");
  const leetcodeLink = document.querySelector("[data-leetcode-link]");
  const resumeLink = document.querySelector("[data-resume-link]");

  if (messageLink) {
    messageLink.addEventListener("click", () => triggerIslandNotification("✉️", "Opening Mail Client..."));
  }
  if (githubLink) {
    githubLink.addEventListener("click", () => triggerIslandNotification("🐙", "Opening GitHub profile..."));
  }
  if (leetcodeLink) {
    leetcodeLink.addEventListener("click", () => triggerIslandNotification("🧠", "Opening LeetCode profile..."));
  }
  if (resumeLink) {
    resumeLink.addEventListener("click", () => triggerIslandNotification("📄", "Opening Resume PDF..."));
  }
}

function setupClock() {
  const clockEl = document.querySelector("[data-status-time]");
  if (!clockEl) return;

  function updateClock() {
    const now = new Date();
    let hours = now.getHours();
    let minutes = now.getMinutes();

    hours = hours < 10 ? "0" + hours : hours;
    minutes = minutes < 10 ? "0" + minutes : minutes;

    clockEl.textContent = `${hours}:${minutes}`;
  }

  updateClock();
  setInterval(updateClock, 1000);
}

function setupParallax() {
  document.addEventListener("mousemove", (e) => {
    if (window.matchMedia("(max-width: 860px)").matches) return;
    const x = (e.clientX / window.innerWidth - 0.5) * -30; // Inverse move
    const y = (e.clientY / window.innerHeight - 0.5) * -30;
    if (background) {
      background.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    }
  });
}

function setupContextMenu() {
  const contextMenu = document.getElementById("context-menu");
  if (!contextMenu) return;

  document.addEventListener("contextmenu", (e) => {
    const appButton = e.target.closest(".project-app");
    const dockIcon = e.target.closest("[data-dock-item]");
    
    if (appButton || dockIcon) {
      e.preventDefault();
      
      let title = "";
      let links = [];
      
      if (appButton) {
        title = appButton.dataset.projectTitle;
        const project = portfolioConfig.projects.find(p => p.title === title);
        if (project) {
          links.push({ label: "Open App", action: () => openProject(project, appButton) });
          if (project.github) links.push({ label: "View on GitHub", url: project.github });
          project.links.forEach(l => links.push({ label: l.label, url: l.url }));
        }
      } else if (dockIcon) {
        title = dockIcon.textContent.trim();
        links.push({ label: "Open " + title, action: () => dockIcon.click() });
      }

      contextMenu.innerHTML = `<div style="padding: 0.2rem 0.6rem; font-size: 0.75rem; color: #888; font-weight: 600;">${title}</div><div class="context-divider"></div>`;
      
      links.forEach(link => {
        const item = document.createElement(link.url ? "a" : "button");
        item.textContent = link.label;
        if (link.url) {
          item.href = link.url;
          item.target = "_blank";
        } else if (link.action) {
          item.onclick = () => {
            link.action();
            contextMenu.classList.remove("is-open");
          };
        }
        contextMenu.appendChild(item);
      });

      // Position
      contextMenu.style.display = "flex";
      let x = e.clientX;
      let y = e.clientY;
      if (x + 200 > window.innerWidth) x = window.innerWidth - 220;
      if (y + 150 > window.innerHeight) y = window.innerHeight - 180;
      contextMenu.style.left = `${x}px`;
      contextMenu.style.top = `${y}px`;
      
      // Delay adding is-open for CSS transition
      requestAnimationFrame(() => {
        contextMenu.classList.add("is-open");
      });
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".ios-context-menu")) {
      contextMenu.classList.remove("is-open");
    }
  });
}

function setBadge(selector, count) {
  const el = document.querySelector(selector);
  if (!el) return;
  const icon = el.querySelector('.dock-icon, .project-icon');
  if (icon) {
    if (count > 0) {
      icon.classList.add('has-badge');
      icon.setAttribute('data-badge', count);
    } else {
      icon.classList.remove('has-badge');
    }
  }
}

function setupSwipeToDismiss() {
  panels.forEach(panel => {
    let startY = 0;
    let currentY = 0;
    
    panel.addEventListener("touchstart", (e) => {
      if (panel.scrollTop === 0) {
        startY = e.touches[0].clientY;
      } else {
        startY = 0;
      }
      panel.style.transition = 'none';
    }, {passive: true});

    panel.addEventListener("touchmove", (e) => {
      if (!startY) return;
      currentY = e.touches[0].clientY;
      const dy = currentY - startY;
      if (dy > 0 && window.matchMedia("(max-width: 860px)").matches) {
        panel.style.transform = `translateY(${dy}px)`;
      }
    }, {passive: true});

    panel.addEventListener("touchend", (e) => {
      if (!startY) return;
      const dy = currentY - startY;
      panel.style.transition = '';
      if (dy > 120 && window.matchMedia("(max-width: 860px)").matches) {
        closePanels();
      }
      panel.style.transform = '';
      startY = 0;
    });
  });
}

function setupControlCenter() {
  const cc = document.getElementById("control-center");
  if (!cc) return;

  const statusIcons = document.querySelector(".status-icons");
  if (statusIcons) {
    statusIcons.style.cursor = "pointer";
    statusIcons.style.pointerEvents = "auto";
    statusIcons.addEventListener("click", () => {
      cc.classList.toggle("is-open");
    });
  }

  let startY = 0;
  let startX = 0;
  document.addEventListener("touchstart", (e) => {
    startX = e.touches[0].clientX;
    startY = e.touches[0].clientY;
  }, {passive: true});
  
  document.addEventListener("touchend", (e) => {
    if (startY < 40 && startX > window.innerWidth * 0.6) {
      const dy = e.changedTouches[0].clientY - startY;
      if (dy > 50) {
        cc.classList.add("is-open");
      }
    }
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest("#control-center") && !e.target.closest(".status-icons")) {
      cc.classList.remove("is-open");
    }
  });

  const wallpaperBtn = document.getElementById("cc-wallpaper-btn");
  if (wallpaperBtn) {
    let themeIndex = 0;
    const themes = [
      "linear-gradient(to bottom right, #0a0a14, #182236)", // Default blue
      "linear-gradient(to bottom right, #1a0b1c, #2a1222)", // Purple
      "linear-gradient(to bottom right, #0b1a14, #122a22)"  // Green
    ];
    wallpaperBtn.addEventListener("click", () => {
      themeIndex = (themeIndex + 1) % themes.length;
      if (background) {
        background.style.background = `
          radial-gradient(circle at 10% 20%, rgba(131, 58, 180, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 90% 10%, rgba(29, 201, 253, 0.3) 0%, transparent 50%),
          radial-gradient(circle at 50% 90%, rgba(252, 176, 69, 0.3) 0%, transparent 50%),
          ${themes[themeIndex]}
        `;
        background.style.backgroundSize = "200% 200%";
      }
    });
  }
}

applyConfig();
renderProjects();
setupPanelButtons();
setupNotesTabs();
setupClock();
setupDockLinkNotifications();
setupParallax();
setupContextMenu();
setupSwipeToDismiss();
setupControlCenter();

// Run on init
setTimeout(() => {
  setBadge('[data-dock-item="message"]', 1);
  setBadge('[data-dock-item="notes"]', 3);
}, 1000);

// Expand dynamic island on landing
setTimeout(() => {
  triggerIslandNotification("⚡", "RaghuOS initialized.");
}, 800);
