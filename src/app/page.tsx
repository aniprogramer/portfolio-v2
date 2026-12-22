import type { Metadata } from "next";
import { Journey } from "@/components/journey/Journey";
import { portfolioData } from "@/data/portfolio";
import { getContributions } from "@/lib/github";

export const metadata: Metadata = {
  title: `${portfolioData.name} | ${portfolioData.headline}`,
  description: portfolioData.seoDescription,
  alternates: { canonical: "/" },
};

export default async function HomePage() {
  return <Journey contributions={await getContributions(portfolioData.socials.github)} />;
}
