const checkout = "/pt/projects/viralizaaigo-checkout"
const fx = "/pt/projects/fxsoftwares"

// Only posts with a destination other than the Portuguese homepage need an entry.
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

export function campaignRedirect(request: Request, kind: "go" | "apply", slug: string) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    return new Response(null, { status: 404 })
  }

  const destination = kind === "go" ? postDestinations.get(slug) ?? "/pt" : "/pt"
  const query = kind === "go"
    ? campaignParams("linkedin", "social", "technical_content", `post_${slug.replaceAll("-", "_")}_01`)
    : campaignParams(slug, "referral", "job_application", "portfolio_field")

  // Keep preview and referral parameters without overriding the link's attribution.
  for (const [key, value] of new URL(request.url).searchParams) {
    if (!key.toLowerCase().startsWith("utm_")) query.append(key, value)
  }
  return new Response(null, {
    status: 307,
    headers: { Location: `${destination}?${query}` },
  })
}
