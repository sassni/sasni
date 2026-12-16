"use client"

import { Github, Linkedin, Mail, Moon, Sun } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"
import SelectedName from "./selected-name"

const iconLinks = [
  { label: "GitHub", href: "https://github.com/sassni", icon: Github, external: true },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sasni", icon: Linkedin, external: true },
  { label: "Email", href: "mailto:shazni121@gmail.com", icon: Mail, external: false },
]

const iconButton =
  "flex h-8 w-8 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-foreground/10 hover:text-foreground"

export default function NavigationDock() {
  const { resolvedTheme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // Default theme is dark, so assume dark until mounted to avoid a flash of the wrong icon
  const isDark = !mounted || resolvedTheme === "dark"

  return (
    <header className="sticky top-0 z-50 shrink-0 bg-background/80 backdrop-blur-xl lg:static lg:bg-transparent lg:backdrop-blur-none">
      <nav className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-4 md:px-6">
        <a
          href="#"
          onClick={(e) => {
            e.preventDefault()
            window.scrollTo({ top: 0, behavior: "smooth" })
          }}
          className="flex items-center gap-3 pl-1"
          aria-label="Sasni, back to top"
        >
          <SelectedName />
          <span className="hidden font-serif text-base italic text-muted-foreground sm:inline">- software engineer</span>
        </a>

        <div className="flex items-center gap-0.5 rounded-full border border-border bg-card p-1">
          {iconLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target={link.external ? "_blank" : undefined}
              rel={link.external ? "noopener noreferrer" : undefined}
              aria-label={link.label}
              title={link.label}
              className={iconButton}
            >
              <link.icon className="h-4 w-4" />
            </a>
          ))}

          <span className="mx-1 h-4 w-px bg-border" aria-hidden />

          <button
            type="button"
            onClick={() => setTheme(isDark ? "light" : "dark")}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            title={isDark ? "Light mode" : "Dark mode"}
            className={iconButton}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>
    </header>
  )
}
