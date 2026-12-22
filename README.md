<div align="center">

# ANIKET DE

### Software engineer · full-stack, AI and real-time systems

*A portfolio you can scroll through like a story, or read like a page.*

<br />

  <img src="https://img.shields.io/badge/Next.js-16-000000?style=for-the-badge&logo=nextdotjs&logoColor=white" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/Three.js-r180-111111?style=for-the-badge&logo=threedotjs&logoColor=white" alt="Three.js r180" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind_CSS 4" />
  <img src="https://img.shields.io/badge/Framer_Motion-12-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer_Motion 12" />

<br /><br />

<a href="#-a-look-inside">Screenshots</a> &nbsp;•&nbsp;
<a href="#-highlights">Highlights</a> &nbsp;•&nbsp;
<a href="#-featured-work">Projects</a> &nbsp;•&nbsp;
<a href="#-run-it-locally">Run it</a> &nbsp;•&nbsp;
<a href="#-connect">Connect</a>

<br /><br />

<!-- After deploying, put your address here and remove the comment markers:
<a href="https://YOUR-ADDRESS.vercel.app"><b>Visit the live site →</b></a>
-->

<img src="docs/screenshots/journey-intro.jpg" alt="Opening scene of the 3D journey: the name Aniket De beside a glowing geodesic globe" width="100%" />

</div>

---

## ✦ Two ways to explore

| | 🌌 Journey | 📄 Classic |
|:--|:--|:--|
| **Feels like** | A five-chapter story told through a 3D world | A refined, fast-to-scan page |
| **How it moves** | The camera flies between scenes as you scroll | Sections reveal as you go |
| **Projects** | Case studies open in a pop-up, so you never lose your place | Each project has its own shareable page |
| **Best for** | The first visit | A recruiter with two minutes |

A switch in the top bar moves between the two at any time.

## ✦ A look inside

<table>
  <tr>
    <td width="50%"><img src="docs/screenshots/work.jpg" alt="A project chapter in the journey view" /></td>
    <td width="50%"><img src="docs/screenshots/case-study.jpg" alt="A case study open in a pop-up over the journey" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Projects as 3D monoliths</b></sub></td>
    <td align="center"><sub><b>Case studies without leaving the story</b></sub></td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/screenshots/classic.jpg" alt="Home section of the classic view" /></td>
    <td width="50%"><img src="docs/screenshots/finale.jpg" alt="Closing chapter of the journey with contact links" /></td>
  </tr>
  <tr>
    <td align="center"><sub><b>Classic view</b></sub></td>
    <td align="center"><sub><b>The final chapter</b></sub></td>
  </tr>
</table>

<div align="center">
  <img src="docs/screenshots/mobile.jpg" alt="The site on three phone screens" width="80%" />
  <br />
  <sub><b>Designed for phones too, not just shrunk to fit</b></sub>
</div>

## ✦ Highlights

- **An interactive 3D globe** that drifts, follows your cursor and spins when you flick it
- **A name that comes apart** letter by letter as you scroll, and reassembles on the way back
- **Live GitHub activity**, read from the public profile and refreshed daily, with no token needed
- **Frosted-glass navigation** that keeps the menu readable over any content
- **Accessible by default:** reduced-motion preferences are respected, and browsers without WebGL get the classic view
- **One source of truth:** all content lives in a single typed file

## ✦ Featured work

| Project | What it is | Built with | Links |
|:--|:--|:--|:--|
| **Wanderlust** | Accommodation marketplace with host-approved bookings | Node.js · Express · MongoDB | [Code](https://github.com/aniprogramer/wanderlust) · [Live](https://ani-wanderlust.onrender.com/) |
| **Sentinel Agents** | LLM agents that audit a repository and propose patches | Python · FastAPI · Docker | [Code](https://github.com/aniprogramer/sentinel-agents) |
| **Zerodha Clone** | Educational trading-style site, dashboard and API | React · Node.js · MongoDB | [Code](https://github.com/aniprogramer/zerodha-clone-mern) |
| **Sangam Connect** | Video meetings with roles, moderation and chat | React · Node.js · LiveKit | [Code](https://github.com/aniprogramer/sangam-connect) |
| **DGA Sentry** | Explainable ML that flags algorithmically generated domains | Python · FastAPI · XGBoost | [Code](https://github.com/aniprogramer/dga-sentry) · [Live](https://dga-sentry.netlify.app/) |
| **Saturn Escape** | A five-minute 3D space cinematic | C++ · OpenGL | [Code](https://github.com/aniprogramer/Saturn-Escape---Warp-Run-OpenGL-Assignment) |

## ✦ Under the hood

```mermaid
flowchart LR
    D[("portfolio.ts<br/>all content")] --> J["/ &nbsp;Journey<br/>React Three Fiber"]
    D --> C["/classic<br/>Scrolling page"]
    D --> P["/projects/[slug]<br/>Case studies"]
    G["GitHub public profile"] -- refreshed daily --> J
    G -- refreshed daily --> C
```

<details>
<summary><b>Project structure</b></summary>

<br />

```text
src/
├── app/                 routes: journey, classic, projects
├── components/
│   ├── journey/         camera path, 3D scenes, chapter text
│   ├── sections/        classic view and case study sections
│   ├── three/           the interactive globe
│   └── ui/              navigation, pop-ups, shared pieces
├── data/portfolio.ts    all content
└── lib/                 GitHub activity and helpers
```

</details>

## ✦ Run it locally

You need **Node.js 20.9** or later.

```bash
git clone https://github.com/aniprogramer/aniket-portfolio.git
cd aniket-portfolio
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | What it does |
|:--|:--|
| `npm run dev` | Starts the development server |
| `npm run build` | Creates a production build |
| `npm start` | Serves the production build |
| `npm run lint` | Checks the code |

**Deploying:** import the repository into [Vercel](https://vercel.com) and set `NEXT_PUBLIC_SITE_URL` to your site's address.

## ✦ Connect

<div align="center">

<a href="mailto:aniketde66@gmail.com"><img src="https://img.shields.io/badge/Email-F9E8A2?style=for-the-badge&logo=gmail&logoColor=black" alt="Email" /></a>
<a href="https://www.linkedin.com/in/aniket-de-2a6166293/"><img src="https://img.shields.io/badge/LinkedIn-0A66C2?style=for-the-badge" alt="LinkedIn" /></a>
<a href="https://github.com/aniprogramer"><img src="https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github" alt="GitHub" /></a>
<a href="https://www.instagram.com/aniketde66/"><img src="https://img.shields.io/badge/Instagram-E4405F?style=for-the-badge&logo=instagram&logoColor=white" alt="Instagram" /></a>

</div>

---

<div align="center">

© 2026 Aniket De. All rights reserved.

</div>
