const stats = [
  { value: "2+", label: "Years building" },
  { value: "4", label: "Live products shipped" },
  { value: "3", label: "Platforms: Web · iOS · Android" },
  { value: "BSc", label: "Computer Science (Hons)" },
]

const stack = [
  { title: "Interface", items: ["React", "Next.js", "React Native", "Expo", "TypeScript", "Tailwind CSS"] },
  { title: "API", items: ["Python", "FastAPI", "Flask", "Node.js", "Express", "GraphQL"] },
  { title: "AI & Data", items: ["LLMs · Gemini", "TensorFlow", "Scikit-learn", "Pandas", "n8n"] },
  { title: "Cloud", items: ["AWS", "Supabase", "PostgreSQL", "Firebase", "Vercel"] },
]

const tools = ["Figma", "Git", "GitHub Actions", "Stripe", "Sentry", "RevenueCat", "Google Maps API", "Jira", "ClickUp"]

export default function AboutPanel() {
  return (
    <div className="space-y-4">
      <div className="rounded-[2rem] border border-border bg-card p-6 sm:p-8">
        <p className="text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
          I build{" "}
          <span className="text-muted-foreground">
            secure web platforms, production mobile apps and AI-driven systems
          </span>
          , and take them from <span className="font-serif font-normal italic">first sketch</span> to the App Store,
          Google Play and the cloud.
        </p>
        <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
          Software engineer specializing in cross-platform mobile and full-stack web development. I work across UI/UX,
          serverless backends, scheduled and real-time workflows, payments and LLM integrations, and I care about
          keeping systems reliable and secure in production.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="rounded-2xl border border-border bg-card p-4">
            <p className="text-3xl font-semibold tracking-tight">{stat.value}</p>
            <p className="mt-1 text-xs leading-snug text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>

      <div className="rounded-[2rem] border border-border bg-card p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">How I build</p>
        <div className="mt-4 grid grid-cols-2 gap-6 sm:grid-cols-4">
          {stack.map((group, i) => (
            <div key={group.title}>
              <p className="text-sm font-medium">
                <span className="mr-1.5 font-mono text-[11px] text-muted-foreground">0{i + 1}</span>
                {group.title}
              </p>
              <ul className="mt-2 space-y-1">
                {group.items.map((item) => (
                  <li key={item} className="text-sm text-muted-foreground">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 border-t border-border pt-4 text-sm text-muted-foreground">
          <span className="font-serif text-base italic text-foreground">Tools - </span>
          {tools.join(" · ")}
        </p>
      </div>
    </div>
  )
}
