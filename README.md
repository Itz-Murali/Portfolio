<div align="center">

<img src="static/main.png" alt="Murali logo" width="140" />

# ✨ Murali Portfolio

**A fast, animated, 3D-flavoured developer portfolio built with SvelteKit, Tailwind CSS and Three.js.**

[![Live Site](https://img.shields.io/badge/Live-itz--murali.com-7C3AED?style=for-the-badge&logo=vercel&logoColor=white)](https://www.itz-murali.com)


[![SvelteKit](https://img.shields.io/badge/SvelteKit-FF3E00?style=for-the-badge&logo=svelte&logoColor=white)](https://svelte.dev/docs/kit)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Three.js](https://img.shields.io/badge/Three.js-000000?style=for-the-badge&logo=threedotjs&logoColor=white)](https://threejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](LICENSE)

<br />

<img src="static/preview.jpg" alt="Murali Portfolio preview" width="100%" />

</div>

---

## 📖 About

This is the source code of my personal portfolio, **[itz-murali.com](https://www.itz-murali.com)**. It showcases my projects, skills and the things I enjoy outside of coding, wrapped in a day/night themed design with smooth animations and interactive 3D scenes.

I'm **Murali (Itz-Murali)**, a student developer from Karnataka, India, building websites, APIs, Telegram bots and 3D web experiences with TypeScript.

## 🌟 Features

- 🌗 **Day / Night theme**: separate hero artwork, falling petals in the day and falling stars at night
- 🖥️ **Responsive hero**: the profile picture and details sit side by side on desktop and on short landscape screens, and the section fits exactly one browser height
- 🪙 **Spinning profile coin**: tap the avatar to flip it, with an automatic fallback image if the avatar API is slow
- 🎬 **Smooth scroll reveals**: lightweight reveal animations that skip instantly when you scroll fast
- 🌌 **Interactive 3D scenes**: a project galaxy, a skill orbit, a signal Earth and code particles, all built with Three.js
- 🧩 **Skill sheets**: tap a technology to see what it is, who made it, what I use it for and a code sample
- 🗂️ **Project showcase**: featured projects on the home page plus a full `/projects` page
- 📊 **Live GitHub stats**: stars, forks, languages, repos and followers fetched through a server route
- 🎮 **Hobby overlays**: full-screen mini experiences for Coding, Music, Sleeping, Eevee and Vishnuvardhan fan pages, including a music player with a visualizer and a night sound mixer (rain, wind, crickets)
- 📱 **PWA ready**: web manifest, app icons and a service worker for offline caching
- 🔍 **SEO optimised**: Open Graph and Twitter cards, JSON-LD, sitemap, robots.txt and search engine verification files
- ♿ **Accessible**: semantic markup, ARIA labels and reduced-motion support

## 🛠️ Tech Stack

| Area | Tools |
| --- | --- |
| Framework | [SvelteKit 2](https://svelte.dev/docs/kit) with [Svelte 5](https://svelte.dev/) (runes) |
| Language | TypeScript and JavaScript |
| Styling | [Tailwind CSS 3](https://tailwindcss.com/), PostCSS, Autoprefixer |
| 3D | [Three.js](https://threejs.org/) with custom shaders |
| Build tool | [Vite 7](https://vite.dev/) |
| Hosting | [Vercel](https://vercel.com/) via `@sveltejs/adapter-vercel` |

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- npm (comes with Node.js)

### Installation

```bash
# 1. Clone the repository
git clone https://github.com/Itz-Murali/Portfolio.git
cd Portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server with hot reload |
| `npm run build` | Create an optimised production build |
| `npm run preview` | Preview the production build locally |
| `npm run check` | Type-check the project with `svelte-check` |




│   │   └── utils/              # Helpers




## ☁️ Deployment

The project is configured for [Vercel](https://vercel.com/):

1. Push the repository to GitHub.
2. Import it in Vercel. The framework is detected automatically.
3. (Optional) Add `GITHUB_TOKEN` under **Settings → Environment Variables**.
4. Deploy. Vercel runs `npm run build` and serves the result.

`vercel.json` sets security headers, long-lived caching for hashed assets, images and audio, and short caching for the manifest, robots and sitemap.

## 🤝 Contributing

Suggestions and bug reports are welcome. Please open an issue first to discuss what you'd like to change. Pull requests are appreciated for fixes and improvements.

## 📬 Contact

- 🌐 Website: [itz-murali.com](https://www.itz-murali.com)
- 🐙 GitHub: [@Itz-Murali](https://github.com/Itz-Murali)
- ✈️ Telegram: [@ChikuBots](https://t.me/ChikuBots)
- 📧 Email: [Itz-Murali@outlook.com](mailto:Itz-Murali@outlook.com)
- 📸 Instagram: [@itz.murali._1](https://instagram.com/itz.murali._1)
- 💻 CodePen: [MysticalDevs](https://codepen.io/MysticalDevs)

## 📄 License

Released under the [MIT License](LICENSE). The artwork, photos and music in `static/` belong to their respective owners and are not covered by this license, so please replace them with your own if you reuse the project.

<div align="center">

Made with 💜 by **Murali & Anya**

⭐ If you like this project, consider giving it a star!

</div>
