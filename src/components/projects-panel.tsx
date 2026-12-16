"use client"

import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

type ProjectLink = { label: string; href: string }

type Project = {
  title: string
  category: string
  status: string
  highlight: string
  description: string
  tags: string[]
  links: ProjectLink[]
  logo: string
  colors: [string, string]
}

export const projects: Project[] = [
  {
    title: "MessageFuture",
    category: "Web · iOS · Android",
    status: "Live product",
    highlight: "Messages that arrive at the right moment.",
    description:
      "Emotional-messaging platform for text, audio, video and image messages scheduled for future delivery, including legacy messages released by a trusted guardian. Serverless delivery pipeline on AWS Lambda + EventBridge, Alive Check-in safety feature and Stripe-backed credits.",
    tags: ["Next.js", "React Native", "Expo", "TypeScript", "FastAPI", "AWS Lambda", "Supabase", "Stripe", "Sentry"],
    links: [
      { label: "Visit site", href: "https://messagefuture.com/" },
      { label: "App Store", href: "https://apps.apple.com/us/app/messagefuture/id6762098129" },
      { label: "Google Play", href: "https://play.google.com/store/apps/details?id=com.messagefuture.app" },
    ],
    logo: "/projects/messagefuture.png",
    colors: ["#6366f1", "#8b5cf6"],
  },
  {
    title: "GitCortex",
    category: "Developer tool",
    status: "Live dashboard",
    highlight: "A–F health grades for every repo.",
    description:
      "Automated GitHub issue and PR triage bot with a repository-health dashboard: daily digests, stale PR nudges and A–F health grades.",
    tags: ["TypeScript", "Next.js", "GraphQL", "GitHub Actions"],
    links: [
      { label: "Live dashboard", href: "https://sassni.github.io/gitcortex" },
      { label: "GitHub", href: "https://github.com/sassni/gitcortex" },
    ],
    logo: "/projects/gitcortex.svg",
    colors: ["#a1a1aa", "#52525b"],
  },
  {
    title: "Saltbush Cash for Cars",
    category: "Client website",
    status: "Live client site",
    highlight: "PageSpeed 98–100, fully client-editable.",
    description:
      "Mobile-first website for an Adelaide car buyer, fully client-editable in Sanity CMS, scoring 98–100 on PageSpeed.",
    tags: ["Astro", "Sanity CMS", "TypeScript", "Vercel"],
    links: [{ label: "Visit site", href: "https://saltbush-cash-for-cars.vercel.app" }],
    logo: "/projects/saltbush.svg",
    colors: ["#a3e635", "#2ee6c5"],
  },
  {
    title: "Nutrix",
    category: "AI · Health",
    status: "Open source",
    highlight: "Nutrition AI that never guesses the math.",
    description:
      "A custom TensorFlow/Keras model and a deterministic K-Means constraint solver do the computation, while Gemini 2.5 Flash handles coaching, backed by a Last-Known-Good cache for zero downtime.",
    tags: ["Next.js", "TypeScript", "Python", "Flask", "TensorFlow", "Scikit-learn", "Gemini"],
    links: [{ label: "GitHub", href: "https://github.com/sassni/AI-Nutrition-Planner" }],
    logo: "/projects/nutrix.svg",
    colors: ["#10b981", "#059669"],
  },
  {
    title: "Kommon Poll",
    category: "AI · Sentiment analysis",
    status: "Live product",
    highlight: "Keywords tracked, sentiment understood.",
    description:
      "AI-powered sentiment analysis tool for precise keyword tracking and user sentiment evaluation. Built full-stack components and improved keyword tracking accuracy.",
    tags: ["JavaScript", "PHP", "AI"],
    links: [{ label: "Visit site", href: "https://kommonpoll.com/" }],
    logo: "/projects/kommonpoll.png",
    colors: ["#3b82f6", "#2563eb"],
  },
  {
    title: "TravelMatelia",
    category: "AI · Travel",
    status: "Live product",
    highlight: "Trips planned and pooled together.",
    description:
      "AI-powered travel planning platform featuring social trip pooling and automated itinerary generation, deployed on AWS.",
    tags: ["React", "Next.js", "Python", "PostgreSQL", "Supabase", "AWS"],
    links: [{ label: "Visit site", href: "https://travelmatelia.com/" }],
    logo: "/projects/travelmatelia.svg",
    colors: ["#14b8a6", "#059669"],
  },
]

const cover = (colors: [string, string]) =>
  `radial-gradient(120% 120% at 100% 0%, ${colors[0]} 0%, transparent 55%), radial-gradient(90% 90% at 0% 100%, ${colors[1]}80 0%, transparent 60%), #0a0a0a`

export default function ProjectsPanel() {
  const [active, setActive] = useState(0)
  const project = projects[active]
  const [primary, ...secondary] = project.links

  return (
    <div className="space-y-4">
      {/* Selector */}
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-3" aria-label="Choose a project">
        {projects.map((p, i) => (
          <button
            key={p.title}
            type="button"
            onClick={() => setActive(i)}
            aria-pressed={i === active}
            className={cn(
              "group flex items-center gap-3 rounded-2xl border p-2.5 text-left transition-colors",
              i === active ? "border-foreground/50 bg-card" : "border-border hover:border-foreground/25 hover:bg-card",
            )}
          >
            <img
              src={p.logo}
              alt=""
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-xl object-cover ring-1 ring-border transition-transform group-hover:scale-105"
            />
            <span className="min-w-0">
              <span className="block truncate text-sm font-medium">{p.title}</span>
              <span className="block truncate font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                {p.category}
              </span>
            </span>
          </button>
        ))}
      </div>

      {/* Preview */}
      <AnimatePresence mode="wait">
        <motion.article
          key={project.title}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="overflow-hidden rounded-[2rem] border border-border bg-card"
        >
          <a
            href={primary.href}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative block h-52 overflow-hidden sm:h-60"
            aria-label={`${primary.label}: ${project.title}`}
          >
            <div
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-105"
              style={{ background: cover(project.colors) }}
            />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            <div className="relative flex h-full flex-col justify-between p-6 text-white">
              <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.18em] text-white/70">
                <span className="inline-flex items-center gap-3">
                  <img
                    src={project.logo}
                    alt={`${project.title} logo`}
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-xl object-cover ring-1 ring-white/20"
                  />
                  {project.status}
                </span>
                <span>
                  {String(active + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}
                </span>
              </div>
              <div className="flex items-end justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="text-4xl font-semibold leading-none tracking-[-0.04em] sm:text-5xl">{project.title}</h3>
                  <p className="mt-2 font-serif text-lg italic text-white/80 sm:text-xl">{project.highlight}</p>
                </div>
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white text-black transition-transform duration-300 group-hover:rotate-45">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </div>
          </a>

          <div className="space-y-4 p-5 sm:p-6">
            <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
            <div className="flex flex-wrap gap-1.5">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
            <div className="flex flex-wrap gap-2 pt-1">
              {[primary, ...secondary].map((link, i) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-medium transition-opacity",
                    i === 0
                      ? "bg-foreground text-background hover:opacity-85"
                      : "border border-border hover:border-foreground/40",
                  )}
                >
                  {link.label}
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          </div>
        </motion.article>
      </AnimatePresence>
    </div>
  )
}
