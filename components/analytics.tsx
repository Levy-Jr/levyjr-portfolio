"use client"

import type { Dictionary } from "@/content"
import { GoogleTagManager, sendGTMEvent } from "@next/third-parties/google"
import { usePathname } from "next/navigation"
import { useEffect, useState, useSyncExternalStore } from "react"

const containerId = process.env.NEXT_PUBLIC_GTM_ID
const gtmId = process.env.NODE_ENV === "production" && containerId && /^GTM-[A-Z0-9]+$/.test(containerId)
  ? containerId
  : null
const optOutKey = "portfolio.analytics.disabled"

function isEnabled() {
  try {
    return localStorage.getItem(optOutKey) !== "true"
  } catch {
    return false
  }
}

function subscribe() {
  // Reload other tabs too, since unmounting a script cannot stop an active tag.
  function onStorage(event: StorageEvent) {
    if (event.key === optOutKey || event.key === null) window.location.reload()
  }
  window.addEventListener("storage", onStorage)
  return () => window.removeEventListener("storage", onStorage)
}

function trackClick(click: MouseEvent) {
  if (!(click.target instanceof Element)) return
  const link = click.target.closest<HTMLAnchorElement>("a[data-analytics-event]")
  if (!link) return

  const { analyticsEvent: event, buttonLocation, projectSlug } = link.dataset
  const pageLanguage = window.location.pathname.split("/")[1]
  const targetLanguage = link.pathname.split("/")[1]
  if (event === "language_change" && targetLanguage === pageLanguage) return

  sendGTMEvent({
    event,
    page_language: pageLanguage,
    button_location: buttonLocation,
    project_slug: projectSlug,
    cv_language: event === "cv_download" ? (link.pathname.endsWith("_EN.pdf") ? "en" : "pt") : undefined,
    target_language: event === "language_change" ? targetLanguage : undefined,
  })
}

function Tracking({ id }: { id: string }) {
  const pathname = usePathname()

  useEffect(() => {
    document.addEventListener("click", trackClick, true)
    return () => document.removeEventListener("click", trackClick, true)
  }, [])

  useEffect(() => {
    const page = {
      page_language: pathname.split("/")[1],
      button_location: undefined,
      cv_language: undefined,
      target_language: undefined,
      project_slug: undefined,
    }
    sendGTMEvent({ ...page, event: "portfolio_page_view" })
    const project = pathname.match(/^\/(pt|en)\/projects\/([a-z0-9-]+)$/)
    if (project) {
      sendGTMEvent({
        ...page,
        event: "project_view",
        project_slug: project[2],
      })
    }
  }, [pathname])

  return <GoogleTagManager gtmId={id} />
}

export default function Analytics() {
  const enabled = useSyncExternalStore(subscribe, isEnabled, () => false)
  return gtmId && enabled ? <Tracking id={gtmId} /> : null
}

type PreferencesProps = {
  copy: Dictionary["privacy"]["preferences"]
}

export function AnalyticsPreferences({ copy }: PreferencesProps) {
  const enabled = useSyncExternalStore(subscribe, isEnabled, () => null)
  const [failed, setFailed] = useState(false)

  if (!gtmId) return <p>{copy.unavailable}</p>
  if (enabled === null) return <noscript>{copy.unavailable}</noscript>

  function toggle() {
    try {
      localStorage.setItem(optOutKey, String(enabled))
      window.location.reload()
    } catch {
      setFailed(true)
    }
  }

  return (
    <>
      <p>{enabled ? copy.enabled : copy.disabled}</p>
      <button
        type="button"
        className="mt-3 cursor-pointer text-white underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4"
        onClick={toggle}
      >
        {enabled ? copy.disable : copy.enable}
      </button>
      {failed && <p role="alert">{copy.error}</p>}
      <p className="mt-3">{copy.note}</p>
    </>
  )
}
