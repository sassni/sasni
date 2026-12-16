"use client"

import { motion } from "framer-motion"
import { ArrowUpRight, Check, Copy, Download, Phone } from "lucide-react"
import { useState } from "react"
import LiveClock from "./live-clock"

const EMAIL = "shazni121@gmail.com"

const facts = [
  {
    title: "I ship products end to end.",
    note: "From Figma to the App Store, Google Play and AWS.",
  },
  {
    title: "I make AI do the useful parts.",
    note: "LLM features that never guess the math.",
  },
  {
    title: "I'm currently building MessageFuture.",
    note: "Future messages, digital legacy and AI Twins.",
  },
]

const links = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/sasni" },
  { label: "GitHub", href: "https://github.com/sassni" },
]

const PHONE = { display: "+94 71 334 4861", href: "tel:+94713344861" }

export default function HeroSection() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      window.location.href = `mailto:${EMAIL}`
    }
  }

  return (
    <motion.section
      id="home"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="lg:h-full lg:min-h-0"
    >
      <div
        data-lenis-prevent
        className="no-scrollbar relative flex flex-col overflow-hidden rounded-[2rem] border border-border bg-card p-6 sm:p-8 lg:h-full lg:[@media(max-height:760px)]:p-6 lg:overflow-y-auto"
      >
        {/* Soft highlight */}
        <div className="pointer-events-none absolute -left-24 -top-24 h-64 w-64 rounded-full bg-foreground/[0.04] blur-3xl" />

        {/* Status row */}
        <div className="relative flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Open to new roles
          </span>
          <span className="font-mono text-xs text-muted-foreground">
            <LiveClock />
          </span>
        </div>

        {/* Name */}
        <h1 className="relative mt-8 lg:[@media(max-height:760px)]:mt-5 text-[clamp(4rem,min(10vw,12vh),7.25rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
          Sasni
        </h1>
        <p className="relative mt-4 text-base font-medium sm:text-lg">Full-Stack &amp; Mobile Software Engineer</p>
        <p className="relative text-sm text-muted-foreground">
          AI Integrations &amp; Automation · Cloud &amp; Product Engineering
        </p>

        {/* Three things */}
        <p className="relative mt-6 lg:[@media(max-height:760px)]:mt-4 font-serif text-xl italic text-muted-foreground">
          and here are three things about me:
        </p>
        <ol className="relative mt-3 space-y-3">
          {facts.map((fact, i) => (
            <li key={fact.title} className="flex gap-4">
              <span className="w-4 shrink-0 font-serif text-xl italic leading-6 text-muted-foreground">{i + 1}</span>
              <div>
                <p className="font-medium leading-6">{fact.title}</p>
                <p className="text-sm text-muted-foreground">{fact.note}</p>
              </div>
            </li>
          ))}
        </ol>

        {/* Contact */}
        <div aria-hidden className="h-6 shrink-0 lg:h-auto lg:min-h-6 lg:flex-1" />
        <div className="relative border-t border-border pt-5">
          <div className="flex items-center justify-between gap-3">
            <a
              href={`mailto:${EMAIL}`}
              className="group inline-flex min-w-0 items-center gap-1.5 text-base font-medium sm:text-lg"
            >
              <span className="truncate underline-offset-4 group-hover:underline">{EMAIL}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
            <button
              type="button"
              onClick={copyEmail}
              aria-label="Copy email address"
              title="Copy email"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-border px-3 py-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              {copied ? "Copied" : "Copy"}
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <a
              href="/Sasni_SE_Resume.pdf"
              download
              className="inline-flex items-center gap-1.5 rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-opacity hover:opacity-85"
            >
              <Download className="h-3.5 w-3.5" />
              Resume
            </a>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : undefined}
                rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="inline-flex items-center gap-1 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground/40"
              >
                {link.label}
                {link.href.startsWith("http") && <ArrowUpRight className="h-3.5 w-3.5 text-muted-foreground" />}
              </a>
            ))}
            <a
              href={PHONE.href}
              aria-label={`Call ${PHONE.display}`}
              title={PHONE.display}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-4 py-2 text-sm transition-colors hover:border-foreground/40"
            >
              <Phone className="h-3.5 w-3.5" />
              Call
            </a>
          </div>

          <div className="mt-5 flex items-baseline justify-between gap-4 text-muted-foreground">
            <p className="font-serif text-sm italic">Build things that make life better, not just easier.</p>
            <p className="shrink-0 font-mono text-[10px] uppercase tracking-[0.2em]">© 2026</p>
          </div>
        </div>
      </div>
    </motion.section>
  )
}
