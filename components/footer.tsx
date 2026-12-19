"use client"

import { trackLink } from "@/lib/analytics"
import type { Dictionary } from "@/content"
import { getLocalizedPathname } from "@/lib/i18n"
import { cn } from "@/lib/utils"
import DownloadCV from "@/public/baixar-curriculo.svg"
import Image from "next/image"
import Link from "next/link"
import { usePathname } from "next/navigation"
import GradientBorderLink from "./gradient-border-link"

type FooterProps = {
  copy: Dictionary["footer"]
  cvHref: string
  lang: string
  navCopy: Dictionary["nav"]
}

const Footer = ({ copy, cvHref, lang, navCopy }: FooterProps) => {
  const pathname = usePathname()

  const date = new Date()
  const currentYear = date.getFullYear()

  const navItems = [
    { label: navCopy.home, href: `/${lang}` },
    { label: navCopy.projects, href: `/${lang}/projects` },
    { label: navCopy.about, href: `/${lang}/about` },
    { label: navCopy.contact, href: `/${lang}/contact` },
  ]

  return (
    <footer className="w-container mx-auto mt-25 pb-8">
      <div className="border-t border-[#363636] pt-10">
        <div className="flex flex-col items-center gap-8 md:flex-row md:justify-between">
          <nav aria-label="footer navigation">
            <ul className="flex flex-wrap justify-center gap-x-8 gap-y-3 md:justify-start lg:gap-x-10">
              {navItems.map((item) => {
                const isActive = pathname === item.href ||
                  (item.href !== `/${lang}` && pathname.startsWith(`${item.href}/`))

                return (
                  <li key={item.href}>
                    <Link
                      className={cn(
                        "text-[#C3C2B7] transition-colors hover:text-white",
                        isActive && "text-white",
                      )}
                      href={item.href}
                      aria-current={isActive ? "page" : undefined}
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-5">
            <nav className="text-[#C3C2B7]" aria-label="footer language navigation">
              <Link
                scroll={false}
                className={cn(
                  "transition-colors hover:text-white",
                  lang === "pt" && "text-white",
                )}
                {...trackLink("footer", "language_change")}
                href={getLocalizedPathname(pathname, "pt")}
              >
                PT
              </Link>{" "}
              <span>/</span>{" "}
              <Link
                scroll={false}
                className={cn(
                  "transition-colors hover:text-white",
                  lang === "en" && "text-white",
                )}
                {...trackLink("footer", "language_change")}
                href={getLocalizedPathname(pathname, "en")}
              >
                EN
              </Link>
            </nav>

            <GradientBorderLink {...trackLink("footer", "cv_download")} href={cvHref} download>
              {navCopy.downloadCv}
              <Image src={DownloadCV} alt="" width={24} height={24} />
            </GradientBorderLink>
          </div>
        </div>

        <p className="mt-7 text-center text-sm text-[#C3C2B7] sm:text-base">
          © {currentYear} {copy.copyright}
          <span aria-hidden="true"> · </span>
          <Link
            href={`/${lang}/privacy`}
            className="inline-block underline underline-offset-4 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4"
          >
            {copy.privacy}
          </Link>
        </p>
      </div>
    </footer>
  )
}

export default Footer
