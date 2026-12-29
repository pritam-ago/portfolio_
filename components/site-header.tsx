import Link from "next/link"

import { ThemeToggle } from "@/components/theme-toggle"

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-[var(--bg-translucent)] backdrop-blur-[8px] lg:hidden">
      <div className="mx-auto flex h-14 w-full max-w-content items-center justify-between px-5 sm:px-6">
        <Link
          href="/"
          className="inline-flex min-h-[2.75rem] items-center text-meta text-muted transition-colors duration-150 hover:text-fg"
        >
          vikas pritam s
        </Link>
        <div className="flex items-center gap-4">
          <Link
            href="/now"
            className="inline-flex min-h-[2.75rem] min-w-[2.75rem] items-center justify-center text-meta text-muted transition-colors duration-150 hover:text-fg"
          >
            now
          </Link>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
