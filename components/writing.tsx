import { ArrowUpRight } from "lucide-react"

import { Section } from "@/components/section"
import { devto } from "@/lib/content"
import { getArticles } from "@/lib/devto"

export async function Writing() {
  const articles = await getArticles()

  return (
    <Section id="writing" label="Writing">
      <ul className="space-y-6">
        {articles.map((article) => (
          <li key={article.href}>
            <a
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block py-2 font-medium transition-colors duration-150 hover:text-accent"
            >
              {/* An arrow marks titles as links: underlining a whole title is too heavy.
                  The no-break space and joiner keep it on the last word's line. */}
              {article.title}
              {"\u00a0\u2060"}
              <ArrowUpRight aria-hidden="true" className="inline h-[1.1em] w-[1.1em] text-accent" />
            </a>
            <p className="mt-1 text-meta text-muted">
              {article.source}
              <span aria-hidden="true"> · </span>
              <time dateTime={article.date}>{article.dateLabel}</time>
              {article.readingMinutes ? (
                <>
                  <span aria-hidden="true"> · </span>
                  {article.readingMinutes} min read
                </>
              ) : null}
            </p>
          </li>
        ))}
      </ul>
      <p className="mt-6">
        <a
          href={devto.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-meta"
        >
          All posts on dev.to
        </a>
      </p>
    </Section>
  )
}
