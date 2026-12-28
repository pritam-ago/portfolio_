import { Section } from "@/components/section"
import { articles } from "@/lib/content"

export function Writing() {
  return (
    <Section id="writing" label="Writing">
      <ul className="space-y-6">
        {articles.map((article) => (
          <li key={article.href}>
            <a
              href={article.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[2.75rem] items-center font-medium underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
            >
              {article.title}
            </a>
            <p className="mt-1 text-meta text-muted">
              {article.source}
              <span aria-hidden="true"> · </span>
              <time dateTime={article.date}>{article.dateLabel}</time>
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}
