# 🧬 BioLume — Living Human Biology Atlas

**BioLume** is an interactive, trilingual (**English, Hindi, Bengali**) human biology web atlas built for **Class 9–10** students. It pairs anatomically accurate diagrams and **60-FPS HTML5 Canvas simulations** with structured NCERT-aligned lessons, interactive controls, and quick-check quizzes—all powered by pure HTML, CSS, and Vanilla JavaScript with zero external dependencies.

### 🌐 Live Demo
👉 **[Explore BioLume Live](https://bikugithub.github.io/BIO-LUME/)**

---

## ✨ Key Features

- **Switchable Male & Female Full-Body Stage (`index.html`):** Interactive X-Ray anatomical depth slider (*Surface → Muscular → Skeletal → Internal*), Focus Isolation mode, and real-time 60-FPS system animations.
- **All 9 Human Organ Systems LIVE:** Dedicated deep-dive lab pages with clickable hotspot pins, live telemetry metrics, and interactive sliders.
- **Trilingual Support (EN / हिं / বাং):** Instant language switching across **English**, **Hindi (हिन्दी)**, and **Bengali (বাংলা)**, plus an **EN Terms** toggle to display English scientific terminology alongside Hindi/Bengali terms.
- **Dark Lab & Atlas Light Themes:** Clean glassmorphic UI with automatic preference saving via `localStorage`.
- **Interactive 3D Flippable Labs & Guided NCERT Modules:** Step-by-step physiological mechanisms, comparison tables, tap-to-reveal NCERT Q&A, and instant-feedback quizzes.
- **Zero Build Tools Required:** Lightweight, fast-loading static site hosted directly on GitHub Pages.

---

## 🫀 All 9 Live Organ Systems

| # | Organ System | Live Page | Interactive Highlights |
| :-: | :--- | :--- | :--- |
| 1 | **Circulatory System** | `circulatory.html` | Live heart cross-section, SA/AV electrical wave, BPM & Cardiac Output control, Blood Cells lab (RBC, 5 WBC types & phagocytosis, Platelets clotting) |
| 2 | **Respiratory System** | `respiratory.html` | Breathing mechanics, trachea, lungs, diaphragm movement & alveoli $O_2$/$CO_2$ gas exchange |
| 3 | **Nervous System** | `nervous.html` | Brain lobes, reflex arc simulation & 3D flippable Neuron and Synapse transmission lab |
| 4 | **Muscular System** | `muscular.html` | Biceps/Triceps antagonistic arm lab, 3 muscle types, sliding-filament Sarcomere & cramps |
| 5 | **Skeletal System** | `skeletal.html` | 206 bones (Axial 80 / Appendicular 126 filter), 4 movable joints simulator, Bone Marrow & fracture healing |
| 6 | **Digestive System** | `digestive.html` | Alimentary canal peristalsis with live pH spectrum, Enzyme chemistry lab & 3D flippable Intestinal Villi ↔ Bile fat emulsification lab |
| 7 | **Reproductive System** | `reproductive.html` | Connected Male & Female anatomy, ovulation & uterine rest cycle, live Sperm Path & Fertilization, and 3D flippable Sperm–Egg Fusion ↔ 4-stage Foetus & Placenta lab |
| 8 | **Endocrine System** | `endocrine.html` | All 9 endocrine glands with bloodstream delivery, Adrenaline Fight-or-Flight simulator, and 3D flippable Pancreas (Islets of Langerhans Insulin/Glucagon) ↔ Pituitary–Thyroid Goitre feedback lab |
| 9 | **Urinary (Excretory) System** | `urinary.html` | Guided NCERT Chapter layout: Kidneys/Ureters/Bladder/Urethra + Kidney Cross-Section, Hydration slider, 3-step Nephron (180 L → 1–2 L), Hemodialysis & Organ Donation, Alveoli vs. Nephron table, NCERT Q&A & quiz |

---

## 🛠️ Tech Stack

- **HTML5 & SVG:** Semantic structure and scalable anatomical silhouettes.
- **HTML5 Canvas (2D):** Smooth 60-FPS physiological simulations and particle systems.
- **CSS3:** Responsive layouts, CSS variables, Dark/Light themes, and 3D card flip transitions.
- **Vanilla JavaScript (ES6+):** Modular state management (`lang.js`), trilingual dictionaries, and real-time simulation loops.

---

## 📂 Project Structure

```text
BIO-LUME/
├── index.html          # Full-body Male/Female interactive stage & Organ Dock
├── style.css           # Global theme tokens, glassmorphic UI & 3D flip styles
├── lang.js             # Shared state, EN/HI/BN dictionary & page routing
├── body.js             # Full-body 60-FPS canvas engine & X-Ray controller
├── circulatory.html    # Circulatory System & Blood Cells Lab
├── respiratory.html    # Respiratory System & Gas Exchange Lab
├── nervous.html        # Nervous System, Neuron & Synapse Lab
├── muscular.html       # Muscular System & Sarcomere Lab
├── skeletal.html       # Skeletal System & 206 Bones Lab
├── digestive.html      # Digestive System, Enzymes, Villi & Bile Lab
├── digestive.js
├── reproductive.html   # Male/Female Anatomy, Fertilization & Foetus Lab
├── reproductive.js
├── endocrine.html      # 9 Endocrine Glands, Adrenaline, Pancreas & Thyroid Lab
├── endocrine.js
├── urinary.html        # Guided NCERT Human Excretory System, Nephron & Dialysis
├── urinary.js
└── README.md
```

---

## 🚀 Run Locally

No installation or build step is needed:

```bash
git clone [https://github.com/bikugithub/BIO-LUME.git](https://github.com/bikugithub/BIO-LUME.git)
cd BIO-LUME
```

Open `index.html` directly in any modern browser (or launch with VS Code **Live Server**).

---

## 📚 Educational Alignment

Designed specifically for **Class 9 & Class 10** life science curricula (**NCERT / CBSE / ICSE / WBBSE**), focusing on visual clarity, high-yield board-exam mechanisms, and multilingual accessibility.

---

## 🔗 Live Website

Visit **[https://bikugithub.github.io/BIO-LUME/](https://bikugithub.github.io/BIO-LUME/)** to explore the complete atlas.
