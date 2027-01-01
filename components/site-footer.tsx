import { footer } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="border-t border-line lg:col-start-2 lg:mr-12 lg:max-w-content">
      <div className="mx-auto w-full max-w-content px-5 py-8 text-meta text-muted sm:px-6 lg:px-0">
        {footer.copyright}
        <span aria-hidden="true"> · </span>
        <a
          href="https://coldpacket.dev"
          className="underline decoration-accent decoration-1 underline-offset-4 transition-colors duration-150 hover:text-accent hover:decoration-2"
        >
          coldpacket.dev
        </a>
      </div>
    </footer>
  )
}
