import { campaignRedirect } from "@/lib/tracking-links"

export async function GET(request: Request, context: RouteContext<"/apply/[platform]">) {
  const { platform } = await context.params
  return campaignRedirect(request, "apply", platform)
}
