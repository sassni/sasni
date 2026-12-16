<div align="center">

# Sasni

**Full-Stack & Mobile Software Engineer**

AI Integrations & Automation · Cloud & Product Engineering

[**sasni.is-a.dev**](https://sasni.is-a.dev) &nbsp;·&nbsp; [LinkedIn](https://www.linkedin.com/in/sasni) &nbsp;·&nbsp; [GitHub](https://github.com/sassni) &nbsp;·&nbsp; [Resume](https://sasni.is-a.dev/Sasni_SE_Resume.pdf)

<br />

<a href="https://sasni.is-a.dev">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/preview-dark.png" />
    <source media="(prefers-color-scheme: light)" srcset="docs/preview-light.png" />
    <img alt="Screenshot of the portfolio: intro card on the left, project showcase on the right" src="docs/preview-dark.png" width="100%" />
  </picture>
</a>

</div>

<br />

## About

This is the source of my personal portfolio. It is built to be quick to scan: everything is reachable from a single screen, with no long scrolling and no separate pages.

- **Pinned intro card** with a live local clock, contact details, a one-click email copy and a resume download.
- **In-place section switcher** for Work, Experience, About and Education. On desktop only the right-hand panel scrolls, so the intro never moves. Each section has its own link, such as `/#experience`.
- **Project showcase** with real product logos, a preview per project and direct links to the live site, App Store, Google Play or GitHub.
- **Experience timeline** as expandable rows, so the current role is open and older roles stay compact.
- **Dark and light themes** in pure black and white, with a theme toggle in the header.
- **Responsive** from phones to wide screens, with a sticky header on mobile.

## Featured work

| Project | What it is | Links |
| --- | --- | --- |
| **MessageFuture** | Time capsules, digital-legacy messages and AI Twins on web, iOS and Android | [Web](https://messagefuture.com) · [App Store](https://apps.apple.com/us/app/messagefuture/id6762098129) · [Google Play](https://play.google.com/store/apps/details?id=com.messagefuture.app) |
| **GitCortex** | GitHub triage bot and repository health dashboard with A-F grades | [Live](https://sassni.github.io/gitcortex) · [Code](https://github.com/sassni/gitcortex) |
| **Saltbush Cash for Cars** | Mobile-first client website, fully editable in Sanity CMS, PageSpeed 98-100 | [Live](https://saltbush-cash-for-cars.vercel.app) |
| **Nutrix** | Nutrition and fitness AI where a Keras model and K-Means solver do the math | [Code](https://github.com/sassni/AI-Nutrition-Planner) |
| **Kommon Poll** | AI-powered sentiment analysis and keyword tracking | [Web](https://kommonpoll.com) |
| **TravelMatelia** | AI travel planning with social trip pooling and itinerary generation | [Web](https://travelmatelia.com) |

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, CSS variables for theming |
| Motion | Framer Motion, Lenis smooth scrolling |
| Fonts | Geist, Geist Mono, Instrument Serif via `next/font` |
| Icons | Lucide |
| Hosting | Vercel, with Vercel Analytics |

## Getting started

Requires Node.js 20.9 or later.

```bash
git clone https://github.com/sassni/sasni.git
cd sasni
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |

## Project structure

```text
src/
  app/
    layout.tsx            Fonts, metadata and theme provider
    page.tsx              Two-pane layout (intro card + section switcher)
    globals.css           Theme colours and global styles
    icon.png              Browser tab icon
    apple-icon.png        iPhone home-screen icon
  components/
    navigation-dock.tsx   Header: name, social links and theme toggle
    hero-section.tsx      Intro card: title, three facts, contact and resume
    content-tabs.tsx      Work / Experience / About / Education switcher
    projects-panel.tsx    Project data and showcase
    experience-panel.tsx  Experience data and expandable rows
    about-panel.tsx       Summary, stats and tech stack
    education-panel.tsx   Degrees and languages
    selected-name.tsx     The highlighted "sasni" wordmark
    live-clock.tsx        Local time in Colombo
public/
  Sasni_SE_Resume.pdf     Resume served at /Sasni_SE_Resume.pdf
  projects/               Project logos
docs/                     README screenshots
```

## Updating content

All content lives in plain arrays at the top of each component, so no CMS is needed.

- **Projects:** edit the `projects` array in `src/components/projects-panel.tsx` and add the logo to `public/projects/`.
- **Experience:** edit the `experiences` array in `src/components/experience-panel.tsx`.
- **About and skills:** edit `stats`, `stack` and `tools` in `src/components/about-panel.tsx`.
- **Education:** edit `education` and `languages` in `src/components/education-panel.tsx`.
- **Resume:** replace `public/Sasni_SE_Resume.pdf`, keeping the same file name. The old `/sasni-resume.pdf` URL redirects to it.

## Deployment

The site deploys to Vercel on every push to `main` and is served at [sasni.is-a.dev](https://sasni.is-a.dev).

## Contact

Open to new roles. The quickest way to reach me is by [email](mailto:shazni121@gmail.com) or on [LinkedIn](https://www.linkedin.com/in/sasni).

<sub>Build things that make life better, not just easier.</sub>
