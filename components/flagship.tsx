import { InlineLinks } from "@/components/inline-links"
import type { FlagshipProject } from "@/lib/content"

export function Flagship({ project }: { project: FlagshipProject }) {
  const { demo } = project

  return (
    <article>
      <h3 className="text-2xl font-medium tracking-tight [overflow-wrap:anywhere] sm:text-3xl">
        {project.name}
      </h3>
      <p className="mt-4 sm:text-lg sm:leading-relaxed">{project.description}</p>
      <p className="mt-4 text-meta text-muted">{project.stack.join(" · ")}</p>
      <InlineLinks links={project.links} className="mt-2" />

      <picture>
        <source media="(prefers-reduced-motion: reduce)" srcSet={demo.still} />
        <img
          src={demo.src}
          alt={demo.alt}
          width={demo.width}
          height={demo.height}
          loading="lazy"
          className="mt-8 h-auto w-full rounded-lg border border-line"
        />
      </picture>

      <h4 className="mt-10 font-medium">How it works</h4>
      <ol className="mt-4 border-l border-line">
        {project.steps.map((step) => (
          <li
            key={step}
            className="relative py-1.5 pl-6 before:absolute before:left-0 before:top-1/2 before:h-px before:w-3 before:bg-muted"
          >
            {step}
          </li>
        ))}
      </ol>

      <dl className="mt-10 border-t border-line">
        {project.facts.map((fact) => (
          <div key={fact.label} className="border-b border-line py-3 sm:flex sm:gap-4">
            <dt className="text-muted sm:w-28 sm:shrink-0">{fact.label}</dt>
            <dd className="sm:flex-1">{fact.value}</dd>
          </div>
        ))}
      </dl>
    </article>
  )
}
