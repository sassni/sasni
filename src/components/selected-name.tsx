import { cn } from "@/lib/utils"

// "sasni" styled like a text selection: a soft blue highlight with a selection handle at each end.
export default function SelectedName({ className }: { className?: string }) {
  return (
    <span className={cn("relative inline-flex items-center", className)}>
      {/* Start handle: dot on top, line down the left edge */}
      <span aria-hidden className="absolute -left-[3px] -top-[5px] bottom-0 flex flex-col items-center">
        <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-blue-500 dark:bg-blue-400" />
        <span className="-mt-px w-[1.5px] flex-1 bg-blue-500 dark:bg-blue-400" />
      </span>

      <span className="rounded-[2px] bg-blue-500/20 px-[3px] text-lg font-semibold leading-snug tracking-tight dark:bg-blue-400/30">
        sasni
      </span>

      {/* End handle: line down the right edge, dot at the bottom */}
      <span aria-hidden className="absolute -bottom-[5px] -right-[3px] top-0 flex flex-col items-center">
        <span className="-mb-px w-[1.5px] flex-1 bg-blue-500 dark:bg-blue-400" />
        <span className="h-[7px] w-[7px] shrink-0 rounded-full bg-blue-500 dark:bg-blue-400" />
      </span>
    </span>
  )
}
