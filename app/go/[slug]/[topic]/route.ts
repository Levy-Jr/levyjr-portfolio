import { postRedirect } from "@/lib/tracking-links"

export async function GET(request: Request, context: RouteContext<"/go/[slug]/[topic]">) {
  const { slug, topic } = await context.params
  return postRedirect(request, slug, topic)
}
