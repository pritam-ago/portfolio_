import { Section } from "@/components/section"
import { SocialLinks } from "@/components/social-links"
import { contact, socialLinks } from "@/lib/content"

export function Contact() {
  return (
    <Section id="contact" label="Contact">
      <p className="text-muted">{contact.blurb}</p>
      <p className="mt-6">
        <a
          href={`mailto:${contact.email}`}
          className="inline-flex min-h-[2.75rem] items-center font-medium underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline sm:text-lg [overflow-wrap:anywhere]"
        >
          {contact.email}
        </a>
      </p>
      <p className="mt-2">
        <a
          href={contact.issues.href}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[2.75rem] items-center text-meta underline-offset-4 transition-colors duration-150 hover:text-accent hover:underline"
        >
          {contact.issues.label}
        </a>
      </p>
      <SocialLinks links={socialLinks} className="mt-4" />
    </Section>
  )
}
