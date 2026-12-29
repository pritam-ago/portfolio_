"use client"

import { useEffect, useRef, useState } from "react"

import type { NavItem } from "@/lib/content"
import { cn } from "@/lib/utils"

interface SectionNavProps {
  items: NavItem[]
  className?: string
}

/** Scroll events this soon after a jump belong to the jump, not to the reader. */
const JUMP_SETTLE_MS = 300

/**
 * In-page nav that marks the section crossing a line 70% down the viewport,
 * low enough that short sections near the end still cross it on tall screens.
 *
 * Two cases are handled apart: the footer coming fully into view selects the last item,
 * and a clicked item stays selected until the reader scrolls again.
 */
export function SectionNav({ items, className }: SectionNavProps) {
  const [active, setActive] = useState(items[0]?.id)
  const jumpedAt = useRef<number | null>(null)

  useEffect(() => {
    let crossing = items[0]?.id
    let atEnd = false

    const update = () => {
      if (jumpedAt.current === null) setActive(atEnd ? items[items.length - 1]?.id : crossing)
    }

    const sections = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) crossing = entry.target.id
        }
        update()
      },
      { rootMargin: "-70% 0px -30% 0px" }
    )
    for (const { id } of items) {
      const section = document.getElementById(id)
      if (section) sections.observe(section)
    }

    const end = new IntersectionObserver(
      ([entry]) => {
        atEnd = entry.intersectionRatio >= 0.9
        update()
      },
      { threshold: 0.9 }
    )
    const footer = document.querySelector("footer")
    if (footer) end.observe(footer)

    const onScroll = () => {
      if (jumpedAt.current === null) return
      if (performance.now() - jumpedAt.current < JUMP_SETTLE_MS) return
      jumpedAt.current = null
      update()
    }
    window.addEventListener("scroll", onScroll, { passive: true })

    // Arriving on a deep link counts as a jump too.
    const linked = items.find(({ id }) => `#${id}` === window.location.hash)
    if (linked) {
      jumpedAt.current = performance.now()
      setActive(linked.id)
    }

    return () => {
      sections.disconnect()
      end.disconnect()
      window.removeEventListener("scroll", onScroll)
    }
  }, [items])

  return (
    <nav aria-label="Sections" className={className}>
      <ul className="text-meta">
        {items.map(({ id, label }) => {
          const isActive = id === active
          return (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={isActive ? "location" : undefined}
                onClick={() => {
                  jumpedAt.current = performance.now()
                  setActive(id)
                }}
                className={cn(
                  "group inline-flex min-h-[2rem] items-center gap-3 short:min-h-[1.625rem] underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline",
                  isActive && "font-medium text-accent"
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "h-px bg-current transition-[width] duration-150",
                    isActive ? "w-10" : "w-5 group-hover:w-10"
                  )}
                />
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
