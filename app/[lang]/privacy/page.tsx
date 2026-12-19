import { AnalyticsPreferences } from "@/components/analytics"
import { getDictionary } from "@/content"
import { createPageMetadata } from "@/lib/seo"
import type { Metadata } from "next"

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  const { lang } = await params
  const { footer, privacy } = getDictionary(lang)
  return createPageMetadata({
    lang,
    title: footer.privacy,
    description: privacy.intro,
    route: "/privacy",
  })
}

const linkStyle = "inline-block mt-3 text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"

export default async function Privacy({ params }: PageProps<"/[lang]/privacy">) {
  const { lang } = await params
  const { footer, privacy } = getDictionary(lang)

  return (
    <main className="w-container mx-auto">
      <article className="max-w-[65ch] space-y-10 leading-relaxed text-[#C3C2B7] [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-semibold [&_h2]:text-white">
        <div>
          <h1 className="text-3xl font-bold text-white sm:text-4xl">{footer.privacy}</h1>
          <p className="mt-2 text-sm">{privacy.updated}</p>
          <p className="mt-6">{privacy.intro}</p>
        </div>
        <section>
          <h2>{privacy.preferences.title}</h2>
          <AnalyticsPreferences copy={privacy.preferences} />
        </section>
        <section>
          <h2>{privacy.dataTitle}</h2>
          <p>{privacy.data}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5">
            {privacy.items.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>{privacy.processingTitle}</h2>
          <p>{privacy.processing}</p>
          <a className={linkStyle} href={`https://policies.google.com/privacy?hl=${lang === "pt" ? "pt-BR" : "en"}`}>
            {privacy.google}
          </a>
        </section>
        <section>
          <h2>{privacy.contactTitle}</h2>
          <p>{privacy.contact}</p>
          <a className={linkStyle} href="mailto:levyjrdev@gmail.com">levyjrdev@gmail.com</a>
        </section>
      </article>
    </main>
  )
}
