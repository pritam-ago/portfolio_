import { Section } from "@/components/section"
import { devto } from "@/lib/content"
import { getArticles } from "@/lib/devto"

export async function Writing() {
  const articles = await getArticles()

  return (
    <Section id="writing" label="Writing">
      {articles.length === 0 ? (
        <p className="text-muted">Nothing published yet.</p>
      ) : (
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
      )}
      <p className="mt-6">
        <a
          href={devto.profile}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[2.75rem] items-center text-meta underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
        >
          All posts on dev.to
        </a>
      </p>
    </Section>
  )
}
