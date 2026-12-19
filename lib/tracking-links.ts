import { pt } from "../content/pt"

const caseStudies = new Map(
  pt.projectsPage.featured.projects.map(({ slug, links }) => [slug, links.caseStudy]),
)

const checkout = "/pt/projects/viralizaaigo-checkout"
const fx = "/pt/projects/fxsoftwares"

// Explicit aliases take precedence over project slugs on single-segment links.
const postDestinations = new Map([
  ["webhooks", checkout],
  ["webhook-retries", checkout],
  ["webhook-security", checkout],
  ["webhook-idempotency", checkout],
  ["checkout", checkout],
  ["payments", checkout],
  ["coolify", fx],
  ["maintenance", "/pt/projects"],
])

function campaignParams(
  platform: string,
  medium: string,
  campaign: "professional_profile" | "technical_content" | "job_application",
  content: string,
) {
  return new URLSearchParams({
    utm_source: platform,
    utm_medium: medium,
    utm_campaign: campaign,
    utm_content: content,
  })
}

function trackingLink(source: string, destination: string, ...params: Parameters<typeof campaignParams>) {
  const query = campaignParams(...params)
  return { source, destination: `${destination}?${query}`, permanent: false }
}

export const trackingLinks = [
  trackingLink("/github", "/pt", "github", "referral", "professional_profile", "profile"),
  trackingLink("/github-readme", "/pt", "github", "referral", "professional_profile", "profile_readme"),
  trackingLink("/linkedin", "/pt", "linkedin", "social", "professional_profile", "profile"),
  trackingLink("/linkedin-featured", "/pt", "linkedin", "social", "professional_profile", "featured"),
  trackingLink("/linkedin-about", "/pt", "linkedin", "social", "professional_profile", "about"),
  ...["pt", "en"].map((lang) =>
    trackingLink(`/cv-${lang}`, `/${lang}`, "resume", "document", "job_application", `cv_${lang}`),
  ),
]

const validSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/

export function applicationRedirect(request: Request, platform: string) {
  if (!validSlug.test(platform)) return new Response(null, { status: 404 })

  const query = campaignParams(platform, "referral", "job_application", "portfolio_field")
  return redirect(request, "/pt", query)
}

export function postRedirect(request: Request, slug: string, topic?: string) {
  if (!validSlug.test(slug) || (topic !== undefined && !validSlug.test(topic))) {
    return new Response(null, { status: 404 })
  }

  const project = caseStudies.get(slug)
  const destination = topic ? project : postDestinations.get(slug) ?? project ?? "/pt"
  if (!destination) return new Response(null, { status: 404 })

  // Double underscores cannot occur in a normalized single-segment slug.
  const post = (topic ? `${slug}__${topic}` : slug).replaceAll("-", "_")
  const query = campaignParams("linkedin", "social", "technical_content", `post_${post}_01`)
  return redirect(request, destination, query)
}

function redirect(request: Request, destination: string, query: URLSearchParams) {
  // Keep preview and referral parameters without overriding the link's attribution.
  for (const [key, value] of new URL(request.url).searchParams) {
    if (!key.toLowerCase().startsWith("utm_")) query.append(key, value)
  }
  return new Response(null, {
    status: 307,
    headers: { Location: `${destination}?${query}` },
  })
}
