type ContactEvent = "cv_download" | "email_click" | "github_click" | "linkedin_click"
type LinkEvent = ContactEvent | "language_change" | "project_live_click" | "project_navigation"

export function contactEvent(href: string): ContactEvent | undefined {
  if (href.startsWith("/cv/")) return "cv_download"
  if (href.startsWith("mailto:")) return "email_click"
  if (href.startsWith("https://github.com/")) return "github_click"
  if (/^https:\/\/(www\.)?linkedin\.com\//.test(href)) return "linkedin_click"
}

export function trackLink(location: string, event?: LinkEvent, slug?: string) {
  return {
    "data-analytics-event": event,
    "data-button-location": location,
    "data-project-slug": slug,
  }
}
