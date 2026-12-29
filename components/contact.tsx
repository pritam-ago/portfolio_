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
          className="text-link font-medium sm:text-lg [overflow-wrap:anywhere]"
        >
          {contact.email}
        </a>
      </p>
      <p className="mt-2">
        <a
          href={contact.issues.href}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link text-meta"
        >
          {contact.issues.label}
        </a>
      </p>
      <SocialLinks links={socialLinks} className="mt-4" />
    </Section>
  )
}
