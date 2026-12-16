import NavigationDock from "@/components/navigation-dock"
import HeroSection from "@/components/hero-section"
import ContentTabs from "@/components/content-tabs"

export default function Home() {
  return (
    // Desktop: fixed-height app shell (page never scrolls; only the right panel does).
    // Mobile: normal document flow.
    <main className="relative flex min-h-dvh flex-col bg-background text-foreground lg:h-dvh lg:overflow-hidden">
      <NavigationDock />
      <div className="mx-auto grid w-full max-w-7xl flex-1 gap-4 px-4 pb-6 md:px-6 lg:min-h-0 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:grid-rows-[minmax(0,1fr)] lg:gap-6">
        <HeroSection />
        <ContentTabs />
      </div>
    </main>
  )
}
