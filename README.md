# Seasonal Contact Pages (`sakurarain`)

A React + Vite showcase featuring three seasonal contact pages—**Sakura Date**, **Fall Outing**, and **Winter Arc**—each powered by a dedicated falling-particle React component and paired with a top-right theme switcher in `src/App.jsx`.

---

## Seasonal Pages & Previews

### 1. Sakura Rain — Love Date & Contact (`Sakura Date`)
- **Component:** `src/components/sakuraRain/SakuraRainContactPage.jsx`
- **Particle Package:** [`sakura-rain`](https://www.npmjs.com/package/sakura-rain) (`sakura-rain/react`)
- **Install:**
  ```bash
  npm install sakura-rain
  ```
- **Preview:**

![Sakura Rain Love Date Contact Page](./src/assets/sakura.jpeg)

---

### 2. Fall Contact — Outdoor Fun & Nature Play (`Fall Outing`)
- **Component:** `src/components/fallContact/FallContactPage.jsx`
- **Particle Package:** [`falling-leaves`](https://www.npmjs.com/package/falling-leaves) (`falling-leaves/react`)
- **Install:**
  ```bash
  npm install falling-leaves
  ```
- **Preview:**

![Fall Outdoor Fun Contact Page](./src/assets/autumn.jpeg)

---

### 3. Winter Contact — Winter Arc Buddy Check-In (`Winter Arc`)
- **Component:** `src/components/winterContact/WinterContactPage.jsx`
- **Particle Package:** [`react-snowfall`](https://www.npmjs.com/package/react-snowfall) (`react-snowfall`)
- **Install:**
  ```bash
  npm install react-snowfall
  ```
- **Preview:**

![Winter Arc Buddy Contact Page](./src/assets/snowfall.jpg)

---

## Installing Particle Packages

Install all three seasonal effect packages together:

```bash
npm install sakura-rain falling-leaves react-snowfall
```

Or install individually:

```bash
npm install sakura-rain
npm install falling-leaves
npm install react-snowfall
```

---

## Project Setup & Commands

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server (Vite HMR):**
   ```bash
   npm run dev
   ```

3. **Lint the codebase (`oxlint`):**
   ```bash
   npm run lint
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

---

## Project Structure

```text
src/
├── App.jsx                                      # Top-right season switcher & active view
├── App.css                                      # Switcher styles per seasonal theme
├── index.css                                    # Base typography and CSS variables
├── utils/
│   └── formatDate.js                            # Shared readable date formatter
├── assets/
│   ├── sakura.jpeg
│   ├── autumn.jpeg
│   └── snowfall.jpg
└── components/
    ├── sakuraRain/SakuraRainContactPage.jsx
    ├── fallContact/FallContactPage.jsx
    └── winterContact/WinterContactPage.jsx
```
