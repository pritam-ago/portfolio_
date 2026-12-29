import { InlineLinks } from "@/components/inline-links"
import { Section } from "@/components/section"
import { exploring } from "@/lib/content"

export function Exploring() {
  return (
    <Section id="exploring" label="What I’m exploring">
      <p>{exploring.intro}</p>
      <dl className="mt-8">
        {exploring.interests.map((interest) => (
          <div key={interest.name} className="border-t border-line py-5 last:pb-0">
            <dt className="font-medium">{interest.name}</dt>
            <dd className="mt-1">
              <p className="text-muted">{interest.note}</p>
              {interest.links ? <InlineLinks links={interest.links} className="mt-1" /> : null}
            </dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
