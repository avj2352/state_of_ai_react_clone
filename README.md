# State of AI Homepage

A **React** clone of the "State of Web Dev AI" survey homepage, built with **Material UI (MUI v5)**. It replicates the aesthetic and layout of the [Devographics](https://devographics.com/) State of AI report, featuring a dark, monospace-themed UI with a persistent sidebar, responsive layout, SVG logos, sponsor listings, translation credits, and social sharing.

---

## 📁 Project Structure

---

## 🧩 Components

### `StateOfAIHomepage` _(default export)_
The root component. Handles:
- **Responsive layout** using MUI `useMediaQuery`
- **Sidebar state** (open/close toggle on mobile)
- **Theme provisioning** via MUI `ThemeProvider`
- Rendering of all page sections: intro, newsletter, sponsors, translators, and footer

### `SidebarContent`
Renders the full sidebar body including:
- The `SidebarLogo` SVG
- Navigation links (`navItems`) with active-state underline animation
- Language/locale switcher
- Social share buttons (Twitter, Facebook, LinkedIn, Email)
- Close button on mobile

### `MainLogo`
An inline SVG component rendering the large decorative "State of AI 2025" hero graphic with gradient fills.

### `SidebarLogo`
An inline SVG rendering the compact Devographics-style wordmark used in the sidebar header.



---

## 🎨 Theme & Styling

Defined via MUI `createTheme`:

| Token | Value |
|---|---|
| Background | `#182C36` (dark teal) |
| Primary accent | `#76DFFF` (cyan) |
| Text primary | `#FFF6E6` (warm white) |
| Text secondary | `rgba(255, 246, 229, 0.5)` |
| Font family | `IBM Plex Mono`, monospace |
| Button style | Dashed border, no border-radius, hover → solid cyan |
| Links | Cyan, bold, underline on hover |
| Inputs | Dashed border, cyan focus border |

Custom styled components (via MUI `styled`):
- **`SidebarContainer`** — Full-height flex column with dashed right border
- **`SidebarHeader`** — Centered logo bar with dashed bottom border
- **`NavLink`** — Animated underline on active/hover states
- **`SectionTitle`** — Bold section heading

---

## 📐 Layout

The app uses a **sidebar + main content** flex layout:

- **Desktop (≥ 1000px):** Permanent `Drawer` sidebar (240px wide) + scrollable main content area
- **Mobile (< 1000px):** Hamburger menu (`MenuIcon`) triggers a full-screen temporary `Drawer` overlay

---

## 📄 Page Sections

1. **Intro** — Hero SVG logo + editorial text about the survey, including inline links
2. **Newsletter Signup** — Email input + "Notify Me" submit button
3. **Our Partners** — Three sponsors (Neon, Google Chrome, TokyoDev) with logos from `assets.devographics.com`
4. **Translation Help** — Grid of locales (Español, Galego, Indonesia, 日本語, 한국어) with contributor credits
5. **Footer** — "Next: Demographics »" navigation button + bug report / Discord links

---

## 🔧 Navigation Items

The sidebar renders the following sections (all `href="#"` placeholders):

> Introduction · Demographics · Model Providers · IDEs & Editors · Coding Assistants · Code Generation · Other Tools · Usage · Resources · Opinions · Conclusion · Metadata · About

---

## 🚀 Getting Started

### Prerequisites
- Node.js ≥ 16
- Bun >= 1.3.5
- npm or yarn

### Install

- Run `npm i` or `bun install`
- Run `npm start` or `bun start`


Output goes to the `/build` directory.

---

## 📦 Dependencies

| Package | Version | Purpose |
|---|---|---|
| `react` | ^18.2.0 | UI framework |
| `react-dom` | ^18.2.0 | DOM rendering |
| `react-scripts` | 5.0.1 | CRA build tooling |
| `@mui/material` | ^5.15.0 | Component library |
| `@mui/icons-material` | ^5.15.0 | Icon set (Menu, Close, social icons) |
| `@emotion/react` | ^11.11.1 | MUI styling engine |
| `@emotion/styled` | ^11.11.0 | MUI styled components |

> **Note:** The app uses [IBM Plex Mono](https://fonts.google.com/specimen/IBM+Plex+Mono) as its font family. Ensure it is loaded via a `<link>` tag in `public/index.html` or via CSS import for correct rendering.

---

## 📝 Notes

- All navigation links and share buttons use `href="#"` as placeholders — wire them up to real routes/URLs as needed.
- Sponsor images are loaded from `https://assets.devographics.com/sponsors/` (external CDN).
- The survey is **not affiliated** with [The State of AI Report](https://www.stateof.ai/) or the [Vercel State of AI survey](https://vercel.com/).
- The codebase is intentionally contained in a **single component file** (`StateOfAIHomepage.jsx`) for simplicity; consider splitting into separate files for larger-scale development.

---

## 🪪 License

Private project — see `"private": true` in `package.json`.



