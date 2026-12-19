const checkout = "/pt/projects/viralizaaigo-checkout"
const fx = "/pt/projects/fxsoftwares"

// Add a new slug for each post. Keep published slugs and destinations stable.
const posts = [
  { slug: "webhooks", destination: checkout },
  { slug: "webhook-retries", destination: checkout },
  { slug: "webhook-security", destination: checkout },
  { slug: "webhook-idempotency", destination: checkout },
  { slug: "checkout", destination: checkout },
  { slug: "payments", destination: checkout },
  { slug: "coolify", destination: fx },
  { slug: "portfolio", destination: "/pt" },
  { slug: "analytics", destination: "/pt" },
  { slug: "maintenance", destination: "/pt/projects" },
]

function trackingLink(
  source: string,
  destination: string,
  platform: string,
  medium: string,
  campaign: "professional_profile" | "technical_content" | "job_application",
  content: string,
) {
  const query = new URLSearchParams({
    utm_source: platform,
    utm_medium: medium,
    utm_campaign: campaign,
    utm_content: content,
  })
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
  ...["gupy", "linkedin", "indeed"].map((platform) =>
    trackingLink(`/apply/${platform}`, "/pt", platform, "referral", "job_application", "portfolio_field"),
  ),
  ...posts.map(({ slug, destination }) =>
    trackingLink(`/go/${slug}`, destination, "linkedin", "social", "technical_content", `post_${slug.replaceAll("-", "_")}_01`),
  ),
]
