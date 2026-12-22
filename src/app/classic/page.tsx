import type { Metadata } from "next";
import { portfolioData } from "@/data/portfolio";
import { getContributions } from "@/lib/github";
import { ContributionGraph } from "@/components/ui/ContributionGraph";
import { Preloader } from "@/components/ui/Preloader";
import { Navigation } from "@/components/ui/Navigation";
import { GrainOverlay } from "@/components/ui/GrainOverlay";
import { ScrollProgress } from "@/components/ui/ScrollProgress";
import { SceneBackdrop } from "@/components/three/SceneBackdrop";
import { Hero } from "@/components/sections/Hero";
import { Marquee } from "@/components/sections/Marquee";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { Contact } from "@/components/sections/Contact";

export const metadata: Metadata = {
  title: `${portfolioData.name} | Classic view`,
  description: portfolioData.seoDescription,
  alternates: { canonical: "/classic" },
};

export default async function ClassicPage() {
  const contributions = await getContributions(portfolioData.socials.github);

  return (
    <main className="relative min-h-screen bg-bg">
      <GrainOverlay />
      <ScrollProgress />
      <SceneBackdrop />
      <Preloader />
      <Navigation />

      <div className="relative z-10">
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Expertise />
        {contributions && (
          <section aria-label="GitHub activity" className="px-5 pb-28 sm:px-8 md:pb-40 lg:px-12">
            <div className="mx-auto max-w-[1440px] rounded-3xl border border-line bg-bg/80 p-6 sm:p-9">
              <ContributionGraph data={contributions} />
            </div>
          </section>
        )}
        <ProjectShowcase />
        <Contact />
      </div>
    </main>
  );
}
