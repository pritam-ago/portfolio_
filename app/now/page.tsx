import type { Metadata } from "next"

import { Hero } from "@/components/hero"
import { InlineLinks } from "@/components/inline-links"
import { now, site } from "@/lib/content"

const title = `${now.title} — ${site.name}`

export const metadata: Metadata = {
  title,
  description: now.description,
  alternates: { canonical: "/now" },
  openGraph: {
    type: "website",
    url: "/now",
    siteName: site.name,
    title,
    description: now.description,
    locale: "en_US",
    // Setting openGraph here drops the inherited image, so name it again.
    images: "/opengraph-image",
  },
  twitter: { card: "summary_large_image", title, description: now.description, images: "/opengraph-image" },
}

const updatedLabel = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
}).format(new Date(now.updated))

export default function NowPage() {
  return (
    <>
      <Hero page="now" />
      <article className="lg:col-start-2 !mt-0 lg:mr-12 lg:max-w-content lg:pb-24 lg:pt-16">
        <h1 className="text-2xl font-medium tracking-tight sm:text-3xl">{now.title}</h1>
        <p className="mt-2 text-meta text-muted">
          Updated <time dateTime={now.updated}>{updatedLabel}</time>
        </p>
        <dl className="mt-10">
          {now.entries.map((entry) => (
            <div key={entry.name} className="border-t border-line py-6">
              <dt className="font-medium">{entry.name}</dt>
              <dd className="mt-2">
                <p>{entry.note}</p>
                {entry.links ? <InlineLinks links={entry.links} className="mt-1" /> : null}
              </dd>
            </div>
          ))}
        </dl>
      </article>
    </>
  )
}
