import { devto, fallbackArticles, type Article } from "@/lib/content"

const ENDPOINT = `https://dev.to/api/articles?username=${devto.username}&per_page=5`
const ONE_HOUR = 3600
const TIMEOUT_MS = 8000

const monthAndYear = new Intl.DateTimeFormat("en-GB", {
  month: "long",
  year: "numeric",
  timeZone: "UTC",
})

/** Returns null for anything that isn't one of our own dev.to articles. */
function toArticle(value: unknown): Article | null {
  if (typeof value !== "object" || value === null) return null
  const { title, url, published_at, reading_time_minutes } = value as Record<string, unknown>
  if (typeof title !== "string" || typeof url !== "string" || typeof published_at !== "string") {
    return null
  }
  const published = new Date(published_at)
  if (!url.startsWith(`${devto.profile}/`) || Number.isNaN(published.getTime())) return null

  return {
    title,
    href: url,
    source: "dev.to",
    date: published.toISOString().slice(0, 10),
    dateLabel: monthAndYear.format(published),
    readingMinutes: typeof reading_time_minutes === "number" ? reading_time_minutes : undefined,
  }
}

async function fetchArticles(): Promise<Article[]> {
  const response = await fetch(ENDPOINT, {
    headers: { accept: "application/json", "user-agent": "portfolio" },
    next: { revalidate: ONE_HOUR },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  })
  if (!response.ok) throw new Error(`dev.to answered ${response.status}`)

  const body: unknown = await response.json()
  if (!Array.isArray(body)) throw new Error("dev.to sent something other than a list")

  const articles = body.map(toArticle).filter((article) => article !== null)
  // There are published posts, so an empty list means something went wrong at dev.to.
  if (articles.length === 0) throw new Error("dev.to sent no usable articles")
  return articles
}

/**
 * The latest dev.to posts, refreshed at most hourly in the background.
 *
 * A failed refresh throws on purpose: Next.js then keeps serving the last good page.
 * A build has no earlier page to keep, so it uses the checked-in list instead.
 */
export async function getArticles(): Promise<Article[]> {
  try {
    return await fetchArticles()
  } catch (error) {
    if (process.env.NEXT_PHASE !== "phase-production-build") throw error
    console.warn("Using the checked-in article list:", error)
    return fallbackArticles
  }
}
