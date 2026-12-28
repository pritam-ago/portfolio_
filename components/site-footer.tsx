import { footer } from "@/lib/content"

export function SiteFooter() {
  return (
    <footer className="border-t border-line lg:col-start-2 lg:mr-12 lg:max-w-content">
      <div className="mx-auto w-full max-w-content px-5 py-8 text-meta text-muted sm:px-6 lg:px-0">
        {footer.copyright}
      </div>
    </footer>
  )
}
