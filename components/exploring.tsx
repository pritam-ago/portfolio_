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
            <dd className="mt-1 text-muted">{interest.note}</dd>
          </div>
        ))}
      </dl>
    </Section>
  )
}
