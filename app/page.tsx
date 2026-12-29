import type { Metadata } from "next"

import { About } from "@/components/about"
import { Contact } from "@/components/contact"
import { Exploring } from "@/components/exploring"
import { Hero } from "@/components/hero"
import { Stack } from "@/components/stack"
import { Work } from "@/components/work"
import { Writing } from "@/components/writing"
import { flagship, hero, projects, site, socialLinks } from "@/lib/content"

// Set here and not in the root layout, where every other page would claim to be the home page.
export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // Google Search Console checks this again from time to time, so it has to stay.
  verification: { google: "884GzvIGGHFpvGAu5m0-XeC5rbBUjGgGrgfWU42OUG4" },
}

const websiteId = `${site.url}/#website`
const personId = `${site.url}/#person`

/** The projects the About section names, matched to their entries in lib/content.ts. */
const ownWork = [flagship, ...projects.filter((project) => ["Touchy Bandit", "drift", "purrl"].includes(project.name))]

const workJsonLd = ownWork.map((project) => {
  const source = project.links.find((link) => link.label === "source")
  return {
    "@type": source ? "SoftwareSourceCode" : "CreativeWork",
    "@id": `${site.url}/#${project.name.toLowerCase().replaceAll(" ", "-")}`,
    name: project.name,
    description: project.description,
    url: project.links[0].href,
    ...(source ? { codeRepository: source.href, programmingLanguage: project.stack[0] } : {}),
    author: { "@id": personId },
  }
})

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: `${site.url}/`,
      name: site.name,
      alternateName: [site.handle, site.shortName],
      publisher: { "@id": personId },
    },
    {
      "@type": "ProfilePage",
      "@id": `${site.url}/#page`,
      url: `${site.url}/`,
      name: site.title,
      isPartOf: { "@id": websiteId },
      mainEntity: { "@id": personId },
    },
    {
      "@type": "Person",
      "@id": personId,
      name: site.name,
      alternateName: [site.handle, site.shortName],
      url: `${site.url}/`,
      email: `mailto:${site.email}`,
      description: `${hero.role} ${hero.summary}`,
      affiliation: { "@type": "CollegeOrUniversity", name: site.university },
      sameAs: socialLinks.map((link) => link.href),
    },
    ...workJsonLd,
  ],
}

export default function Home() {
  return (
    <>
      <Hero />
      <div className="space-y-20 md:space-y-28 lg:col-start-2 lg:!mt-0 lg:max-w-content lg:mr-12 lg:pb-24 lg:pt-16">
        <Work />
        <Exploring />
        <Writing />
        <About />
        <Stack />
        <Contact />
      </div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
    </>
  )
}
