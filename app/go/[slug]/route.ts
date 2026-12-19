import { postRedirect } from "@/lib/tracking-links"

export async function GET(request: Request, context: RouteContext<"/go/[slug]">) {
  const { slug } = await context.params
  return postRedirect(request, slug)
}
