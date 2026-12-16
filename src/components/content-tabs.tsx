"use client"

import { AnimatePresence, motion } from "framer-motion"
import { useEffect, useRef, useState } from "react"
import { cn } from "@/lib/utils"
import ProjectsPanel, { projects } from "./projects-panel"
import ExperiencePanel, { experiences } from "./experience-panel"
import AboutPanel from "./about-panel"
import EducationPanel from "./education-panel"

const tabs = [
  { id: "work", label: "Work", count: projects.length, Panel: ProjectsPanel },
  {
    id: "experience",
    label: "Experience",
    count: experiences.length,
    Panel: ExperiencePanel,
  },
  { id: "about", label: "About", count: null, Panel: AboutPanel },
  { id: "education", label: "Education", count: null, Panel: EducationPanel },
] as const

type TabId = (typeof tabs)[number]["id"]

export default function ContentTabs() {
  const [active, setActive] = useState<TabId>("work")
  const scrollRef = useRef<HTMLDivElement>(null)

  // Allow deep links like /#experience
  useEffect(() => {
    const hash = window.location.hash.slice(1)
    if (tabs.some((t) => t.id === hash)) setActive(hash as TabId)
  }, [])

  const select = (id: TabId) => {
    setActive(id)
    window.history.replaceState(null, "", `#${id}`)
    scrollRef.current?.scrollTo({ top: 0 })
  }

  const current = tabs.find((t) => t.id === active) ?? tabs[0]

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-w-0 flex-col lg:h-full lg:min-h-0"
    >
      <div
        role="tablist"
        aria-label="Portfolio sections"
        className="no-scrollbar mb-4 flex w-full shrink-0 gap-1 overflow-x-auto rounded-full border border-border bg-card p-1 sm:w-fit"
      >
        {tabs.map((tab) => {
          const selected = tab.id === active
          return (
            <button
              key={tab.id}
              id={`tab-${tab.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${tab.id}`}
              onClick={() => select(tab.id)}
              className={cn(
                "relative flex-1 whitespace-nowrap rounded-full px-2.5 py-2 text-[13px] font-medium transition-colors sm:flex-none sm:px-4 sm:text-sm",
                selected ? "text-background" : "text-muted-foreground hover:text-foreground",
              )}
            >
              {selected && (
                <motion.span
                  layoutId="tab-pill"
                  className="absolute inset-0 rounded-full bg-foreground"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              )}
              <span className="relative z-10">
                {tab.label}
                {tab.count !== null && (
                  <sup className="ml-0.5 hidden font-mono text-[10px] opacity-60 sm:inline">
                    {String(tab.count).padStart(2, "0")}
                  </sup>
                )}
              </span>
            </button>
          )
        })}
      </div>

      {/* Only this area scrolls on desktop */}
      <div ref={scrollRef} data-lenis-prevent className="no-scrollbar lg:min-h-0 lg:flex-1 lg:overflow-y-auto">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            id={`panel-${current.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${current.id}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <current.Panel />
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.section>
  )
}
