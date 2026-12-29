import Link from "next/link"
import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

interface NavLinkProps {
  href: string
  /** Set when this is where the reader is. */
  current?: "location" | "page"
  onClick?: () => void
  children: ReactNode
}

/** A line of the left column's navigation: a rule that lengthens, then the label. */
export function NavLink({ href, current, onClick, children }: NavLinkProps) {
  const className = cn(
    "group inline-flex min-h-[2rem] items-center gap-3 underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline short:min-h-[1.5rem]",
    current && "font-medium text-accent"
  )
  const content = (
    <>
      <span
        aria-hidden="true"
        className={cn(
          "h-px bg-current transition-[width] duration-150",
          current ? "w-10" : "w-5 group-hover:w-10"
        )}
      />
      {children}
    </>
  )

  return href.startsWith("#") ? (
    <a href={href} aria-current={current} onClick={onClick} className={className}>
      {content}
    </a>
  ) : (
    <Link href={href} aria-current={current} onClick={onClick} className={className}>
      {content}
    </Link>
  )
}
