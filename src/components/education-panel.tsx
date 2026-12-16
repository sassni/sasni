const education = [
  {
    degree: "BSc (Hons) Computer Science",
    institution: "Informatics Institute of Technology (IIT)",
    affiliation: "Affiliated with University of Westminster",
    period: "Sep 2021 – Nov 2025",
    achievement: null as string | null,
  },
  {
    degree: "Foundation Certificate in Higher Education - IT",
    institution: "Informatics Institute of Technology (IIT)",
    affiliation: "Affiliated with University of Westminster",
    period: "Sep 2020 – Sep 2021",
    achievement: "Distinction Pass",
  },
]

const languages = [
  { name: "English", level: "Full professional" },
  { name: "Tamil", level: "Native" },
  { name: "Sinhala", level: "Native" },
]

export default function EducationPanel() {
  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] border border-border bg-card">
        {education.map((edu, i) => (
          <div
            key={edu.degree}
            className={`grid gap-x-4 gap-y-1 px-6 py-5 sm:grid-cols-[9.5rem_1fr] ${i > 0 ? "border-t border-border" : ""}`}
          >
            <span className="font-mono text-xs leading-7 text-muted-foreground">{edu.period}</span>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <p className="text-lg font-medium leading-tight tracking-tight">{edu.degree}</p>
                {edu.achievement && (
                  <span className="rounded-full bg-foreground px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-background">
                    {edu.achievement}
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{edu.institution}</p>
              <p className="font-serif text-base italic text-muted-foreground">{edu.affiliation}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-[2rem] border border-border bg-card p-6">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">Languages</p>
        <div className="mt-3 grid grid-cols-3 gap-4">
          {languages.map((lang) => (
            <div key={lang.name}>
              <p className="font-medium">{lang.name}</p>
              <p className="text-xs text-muted-foreground">{lang.level}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
