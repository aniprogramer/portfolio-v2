import { portfolioData, getProjects, getProjectBySlug } from "@/data/portfolio";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { Navigation } from "@/components/ui/Navigation";
import { PageBackdrop } from "@/components/ui/PageBackdrop";
import { ProjectVisual } from "@/components/ui/ProjectVisual";
import { ProjectNavigation } from "@/components/ui/ProjectNavigation";
import { CaseStudy } from "@/components/sections/CaseStudy";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};
  return {
    title: `${project.title} | ${portfolioData.name}`,
    description: project.shortDescription,
    openGraph: { title: project.title, description: project.shortDescription },
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) return notFound();

  return (
    <main className="relative min-h-screen bg-bg text-fg">
      <PageBackdrop />
      <Navigation />

      <div className="relative z-10">
        {/* Hero */}
        <section className="mx-auto max-w-[1440px] px-5 pb-16 pt-40 sm:px-8 lg:px-12">
          <Link
            href="/projects"
            className="eyebrow mb-10 inline-flex min-h-11 items-center gap-2 transition-colors hover:text-gold"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>
          <div className="flex flex-col justify-between gap-12 lg:flex-row lg:items-end">
            <div className="flex flex-col gap-6">
              <div className="flex items-center gap-4 font-mono text-[0.7rem] uppercase tracking-[0.18em]">
                <span className="text-gold">{project.number}</span>
                <span className="h-px w-8 bg-line" />
                <span className="text-muted">{project.category}</span>
                <span className="text-dim">· {project.year} · {project.status}</span>
              </div>
              <h1 className="break-words text-[clamp(3.6rem,11vw,11rem)] leading-[0.84] tracking-[-0.035em] text-fg">
                {project.title}
              </h1>
            </div>
            <p className="max-w-md text-lg leading-relaxed text-muted lg:text-right">
              {project.subtitle ?? project.shortDescription}
            </p>
          </div>
        </section>

        {/* Visual */}
        <section className="mx-auto max-w-[1440px] px-5 pb-20 sm:px-8 lg:px-12">
          <div className="group">
            <ProjectVisual project={project} sizes="100vw" priority />
          </div>
        </section>

        <CaseStudy project={project} />

        <ProjectNavigation slug={project.slug} />
      </div>
    </main>
  );
}

export function generateStaticParams() {
  return getProjects().map((project) => ({ slug: project.slug }));
}
