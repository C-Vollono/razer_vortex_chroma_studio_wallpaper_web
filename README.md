<div align="center">

# ⚡ Razer Vortex Chroma Studio [4K Audio Reactive]

**A next-generation 4K audio-reactive Wallpaper Engine theme powered by a custom WebGL GPU shader, a 3-band radial visualizer, a smart glassmorphic HUD, and real-time Razer Chroma / iCUE LED synchronization.**

[![Wallpaper Engine](https://img.shields.io/badge/Wallpaper%20Engine-Web%204K-44D62C?style=for-the-badge&logo=steam&logoColor=white)](https://steamcommunity.com/sharedfiles/filedetails/?id=3857385243)
[![WebGL](https://img.shields.io/badge/Shader-WebGL%20GLSL-00D8FF?style=for-the-badge&logo=webgl&logoColor=white)](#)
[![Razer Chroma](https://img.shields.io/badge/RGB%20Sync-Razer%20Chroma%20%2F%20iCUE-44D62C?style=for-the-badge&logo=razer&logoColor=white)](#)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](LICENSE)

<br>

<img src="preview.jpg" alt="Razer Vortex Chroma Studio Preview" width="85%" style="border-radius: 12px;" />

</div>

---

## ✨ Key Features

| Feature | Description |
| :--- | :--- |
| 🎨 **3 Color Engine Modes** | Switch seamlessly between **Full RGB Spectrum Cycle**, **Dual-Color Gradient** (custom Primary + Secondary colors), and **Single Static Accent Color**. |
| 🔊 **3-Band Radial Visualizer** | Real-time frequency analysis with 3 selectable styles (*Classic Radial Bars*, *Continuous Neon Wave*, *Cyber Dual Mirror*), bass shockwaves, and chromatic glitch on heavy drops. |
| 🌌 **Custom WebGL GPU Shader** | Hardware-accelerated diagonal light waves across the vortex trails, center-emblem periodic **Laser Scan**, and synchronized left/right ambient edge auras. |
| 🖥️ **Smart Glassmorphic HUD** | Minimalist Clock & Date widget + auto-hiding **Now Playing** media bar with album art, 6-band live equalizer, and real-time timeline progress. Automatically fades out on mouse hover so desktop icons remain accessible. |
| ⌨️ **Razer Chroma / iCUE Sync** | Bridges live audio energy and theme colors to compatible gaming keyboards, mice, and LED strips (can be toggled off anytime to keep your personal Synapse profile). |
| 🌙 **Auto & Manual Night Mode** | Scheduled dimming (`22:00 – 07:00`) or manual toggle with adjustable brightness for comfortable late-night sessions. |

---

## 📁 Architecture & Project Structure

The project is built with zero external dependencies using vanilla JavaScript ES6 classes, HTML5 2D Canvas, and raw WebGL GLSL shaders for maximum FPS and minimal CPU/GPU footprint:

```text
razer_vortex_chroma_studio_wallpaper_web/
├── index.html               # Main entry point, canvas layers & HUD markup
├── style.css                # Glassmorphic HUD styling, transitions & responsive scaling
├── project.json             # Wallpaper Engine user customization schema & color pickers
├── bg.jpg                   # 4K deep-black vortex base artwork
├── preview.jpg              # Steam Workshop & repository thumbnail preview
├── LICENSE                  # MIT License
├── README.md                # Project documentation
└── modules/
    ├── AudioAnalyzer.js     # 3-band FFT frequency smoothing & beat detection
    ├── ChromaSync.js        # Razer Chroma / iCUE peripheral LED bridge
    ├── HudController.js     # Clock, Windows Media Integration & hover fade logic
    ├── OverlayFX.js         # 2D Canvas radial visualizer, vortex comets & shockwaves
    ├── VortexShader.js      # WebGL GLSL vertex/fragment shader pipeline
    └── main.js              # Core render loop & Wallpaper Engine property listener
