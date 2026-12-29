import Link from "next/link"

import { NavLink } from "@/components/nav-link"
import { SectionNav } from "@/components/section-nav"
import { SocialLinks } from "@/components/social-links"
import { ThemeToggle } from "@/components/theme-toggle"
import { hero, heroLinks, navItems, resumeLink, sidebarLinks } from "@/lib/content"
import { cn } from "@/lib/utils"

const nameStyle = "text-hero font-medium [overflow-wrap:anywhere] lg:text-[2.5rem]"
const navStyle = "mt-8 hidden lg:block short:mt-5"

/**
 * The page intro. From lg up it becomes the sticky, full-height left column and
 * takes over the site header's job, so it also carries the theme toggle there.
 * On other pages it only appears from lg up, where it is the way back home.
 * It can still scroll in a very short window, but never shows a scrollbar.
 */
export function Hero({ page = "home" }: { page?: "home" | "now" }) {
  const isHome = page === "home"

  return (
    <section
      id="intro"
      aria-labelledby="intro-name"
      className={cn(
        !isHome && "hidden",
        "animate-rise lg:sticky lg:top-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:flex lg:h-dvh lg:flex-col lg:self-start lg:overflow-y-auto lg:pb-8 lg:pl-12 lg:pr-4 lg:pt-16 lg:[scrollbar-width:none] short:pb-4 short:pt-8"
      )}
    >
      {isHome ? (
        <h1 id="intro-name" className={nameStyle}>
          {hero.name}
        </h1>
      ) : (
        <p id="intro-name" className={nameStyle}>
          <Link href="/" className="transition-colors duration-150 hover:text-accent">
            {hero.name}
          </Link>
        </p>
      )}
      <p className="mt-2 text-muted">{hero.handle}</p>
      <p className="mt-6 lg:mt-4">{hero.role}</p>
      <p className="mt-3 lg:text-sm lg:leading-relaxed">{hero.proof}</p>
      <p className="mt-3 text-muted lg:text-sm lg:leading-relaxed">{hero.summary}</p>
      {isHome ? (
        <SectionNav items={navItems} className={navStyle} />
      ) : (
        <nav aria-label="Site" className={navStyle}>
          <ul className="text-meta">
            {navItems.map(({ id, label }) => (
              <li key={id}>
                <NavLink href={`/#${id}`}>{label}</NavLink>
              </li>
            ))}
            <li>
              <NavLink href="/now" current="page">
                Now
              </NavLink>
            </li>
          </ul>
        </nav>
      )}
      <p className="mt-8 short:mt-4">
        <a
          href={resumeLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[2.75rem] items-center rounded border border-line px-4 text-meta font-medium transition-colors duration-150 hover:border-accent hover:text-accent"
        >
          {resumeLink.label}
        </a>
      </p>
      <SocialLinks links={heroLinks} className="mt-2 lg:hidden" />
      <div className="hidden lg:mt-auto lg:flex lg:items-center lg:justify-between lg:pt-8 short:pt-4">
        <SocialLinks links={sidebarLinks} className="my-0" />
        <ThemeToggle />
      </div>
    </section>
  )
}
