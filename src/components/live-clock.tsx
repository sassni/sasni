"use client"

import { useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export default function LiveClock({
  timeZone = "Asia/Colombo",
  className,
}: {
  timeZone?: string
  className?: string
}) {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    setNow(new Date())
    const id = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(id)
  }, [])

  const text = now
    ? new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone,
      }).format(now)
    : "--:--:--"

  return <span className={cn("tabular-nums", className)}>{text}</span>
}
