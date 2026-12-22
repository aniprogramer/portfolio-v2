import type { Metadata } from "next";
import { Navigation } from "@/components/ui/Navigation";
import { PageBackdrop } from "@/components/ui/PageBackdrop";
import { ProjectsList } from "@/components/sections/ProjectsList";
import { getProjects, portfolioData } from "@/data/portfolio";

export const metadata: Metadata = {
  title: `Projects | ${portfolioData.name}`,
  description: "Full-stack, AI/ML, cybersecurity, real-time and graphics projects by Aniket De.",
};

export default function ProjectsPage() {
  return (
    <main className="relative min-h-screen bg-bg text-fg">
      <PageBackdrop />
      <Navigation />
      <section className="relative z-10 mx-auto flex max-w-[1440px] flex-col gap-16 px-5 pb-32 pt-40 sm:px-8 lg:px-12">
        <header className="flex flex-col gap-6">
          <div className="eyebrow flex items-center gap-4">
            <span className="text-gold">Archive</span>
            <span className="h-px w-10 bg-line" />
            {String(getProjects().length).padStart(2, "0")} projects
          </div>
          <h1 className="text-[clamp(4rem,14vw,14rem)] leading-[0.82] tracking-[-0.035em]">
            All <em className="gold-text pr-[0.05em]">projects</em>
          </h1>
        </header>
        <ProjectsList />
      </section>
    </main>
  );
}
