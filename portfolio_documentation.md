# RaghuOS Glass Portfolio Overview

## Project Description
The **RaghuOS Glass Portfolio** is an interactive, iOS-styled personal portfolio for R Raghunesh (AI Developer). The portfolio is designed to mimic an iPhone interface, complete with a status bar, dynamic island, interactive home screen apps (representing projects), a bottom dock, and a control center. It heavily utilizes a modern "glassmorphic" design aesthetic, characterized by translucent, frosted-glass panels and widgets.

## Directory Structure and File Breakdown

Here is a detailed breakdown of what each file and folder does within the project:

### 1. Root Directory (`/`)
*   **`index.html`**
    *   **Purpose:** The core HTML structure of the portfolio.
    *   **Details:** It defines the semantic structure of the iOS shell (status bar, dynamic island, home indicator). It also houses the static HTML for the Identity widget (top-left), the bottom dock, the Control Center, and the hidden detail panels (About, Contact, Notes/Experience). The actual project "app icons" are dynamically injected into the `<section class="project-space">` container by JavaScript.
*   **`README.txt`**
    *   **Purpose:** The developer manual and quick-start guide.
    *   **Details:** Contains essential instructions on how to maintain and update the portfolio. It explains how to add unlimited projects, change the background, manage draggable icon positions (including resetting `localStorage`), and customize the bottom dock.

### 2. `CSS/` Directory
*   **`style.css`**
    *   **Purpose:** The visual engine of the portfolio.
    *   **Details:** This file handles all the styling required to achieve the iOS aesthetic and glassmorphism (using `backdrop-filter`). It controls layout, typography, animations, responsive design breakpoints, and the visual states of interactive elements like buttons and panels.

### 3. `JS/` Directory
*   **`app.js`**
    *   **Purpose:** The logic and configuration center.
    *   **Details:** This file is crucial for making the portfolio interactive. It contains:
        *   `portfolioConfig`: An object where all projects, their details, and dock items are configured.
        *   **Dynamic Rendering:** Code that reads the configuration and generates the project icons on the screen.
        *   **Drag-and-Drop:** Logic that allows users to drag project icons around the screen and saves their coordinates in the browser's `localStorage` so the layout persists across reloads.
        *   **UI Interactions:** Event listeners for opening and closing detail panels, updating the real-time clock in the status bar, and handling Control Center interactions.

### 4. `assets/` Directory
*   **Purpose:** Storage for all static media files used in the portfolio.
*   **Contents:**
    *   `background.jpg` & `wallpaper.gif`: The wallpapers used for the main background of the UI.
    *   `profile.jpeg`: Raghunesh's profile picture, used in the top-left Identity widget and the About panel.
    *   `icons/`: A subfolder intended for custom `.png` or `.svg` icons for projects that use images instead of emojis.
    *   `resume/resume.pdf`: The downloadable resume document linked from the bottom dock.

## Key Features & Mechanics
*   **Interactive Draggable Icons:** Project icons on the "home screen" can be freely dragged and positioned. Their positions are saved locally, creating a personalized experience.
*   **Data-Driven Projects:** Adding a new project doesn't require writing HTML; it only requires adding a new object to the `portfolioConfig.projects` array in `app.js`.
*   **iOS Emulation:** Accurately recreates features like the Dynamic Island (which shows hints/messages), a Control Center, and a Context Menu, making the web experience feel like a native mobile operating system.
