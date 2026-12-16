"use client"

import { AnimatePresence, motion } from "framer-motion"
import { Plus } from "lucide-react"
import { useState } from "react"
import { cn } from "@/lib/utils"

export const experiences = [
  {
    title: "Software Engineer",
    company: "MessageFuture Inc.",
    note: "MessageFuture began under NukyLabs LLC and became an independent company in Sep 2026",
    period: "Sep 2026 – Present",
    details: [
      "Future Messages (Time Capsules): built workflows for creating messages today and scheduling delivery years or decades ahead for birthdays, graduations, weddings and personal milestones",
      "Timeless Messages (Digital Legacy): developed preservation flows for open-ended messages with trusted-guardian delivery, so messages arrive at the right moment, even after the sender is gone",
      "AI Twins: worked on AI-powered digital representations built from personal stories, memories, knowledge, advice and voice, so loved ones can engage with a person's preserved identity",
    ],
    skills: ["Next.js", "React Native", "Expo", "TypeScript", "Python", "FastAPI", "AWS", "Supabase", "AI"],
  },
  {
    title: "Software Engineer (Full Stack)",
    company: "NukyLabs LLC",
    note: "Software Engineer since Jun 2026 · Associate Software Engineer, Sep 2025 – May 2026",
    period: "Sep 2025 – Present",
    details: [
      "Built MessageFuture, a secure emotional-messaging platform for scheduling encrypted messages and AI interactions",
      "Built TravelMatelia, an AI-powered travel planning platform with social trip pooling and itinerary generation",
      "Built scalable full-stack applications with React/Next.js and Python backends on AWS, with secure authentication and data encryption for privacy compliance",
      "Integrated advanced AI models for core features such as interactive avatars and automated itinerary generation",
      "Built automated n8n and Python workflows for content and Airtable optimization",
    ],
    skills: ["React", "Next.js", "TypeScript", "Node.js", "Python", "FastAPI", "Supabase", "PostgreSQL", "AWS", "n8n"],
  },
  {
    title: "Full Stack Software Engineer - Intern",
    company: "Synapse AI Labs",
    note: undefined as string | undefined,
    period: "Oct 2023 – Oct 2024",
    details: [
      "Engineered full-stack components for Kommon Poll, an AI-powered sentiment analysis tool, improving AI keyword tracking accuracy",
      "Resolved critical application bugs and added features across the platform",
      "Optimized end-to-end performance across multiple web-based platforms",
      "Led a full UI/UX redesign of the corporate website for mobile responsiveness",
      "Integrated custom WordPress plugins for new business services",
    ],
    skills: ["JavaScript", "PHP", "WordPress", "HTML", "CSS"],
  },
]

export default function ExperiencePanel() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <div className="overflow-hidden rounded-[2rem] border border-border bg-card">
      {experiences.map((exp, i) => {
        const isOpen = open === i
        const current = exp.period.includes("Present")
        return (
          <div key={exp.company} className={cn(i > 0 && "border-t border-border")}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? null : i)}
              aria-expanded={isOpen}
              className="group grid w-full grid-cols-[1fr_auto] outline-none focus-visible:bg-foreground/[0.04] items-center gap-x-4 gap-y-1 px-6 py-5 text-left sm:grid-cols-[9.5rem_1fr_auto]"
            >
              <span className="col-span-2 inline-flex items-center gap-2 font-mono text-xs text-muted-foreground sm:col-span-1">
                {current && <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />}
                {exp.period}
              </span>
              <span className="min-w-0">
                <span className="block text-lg font-medium leading-tight tracking-tight">{exp.company}</span>
                <span className="block text-sm text-muted-foreground">{exp.title}</span>
              </span>
              <span
                className={cn(
                  "flex h-8 w-8 items-center justify-center rounded-full border border-border transition-all duration-300 group-hover:border-foreground/40",
                  isOpen && "rotate-45 bg-foreground text-background",
                )}
              >
                <Plus className="h-4 w-4" />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <div className="px-6 pb-6 sm:pl-[calc(9.5rem+2.5rem)]">
                    {exp.note && <p className="mb-3 font-serif text-lg italic text-muted-foreground">{exp.note}</p>}
                    <ul className="space-y-2">
                      {exp.details.map((detail) => (
                        <li key={detail} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-foreground/50" />
                          {detail}
                        </li>
                      ))}
                    </ul>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {exp.skills.map((skill) => (
                        <span
                          key={skill}
                          className="rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
