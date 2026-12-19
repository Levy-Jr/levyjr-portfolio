# Portfolio analytics

The question to answer each month is which profile, post or application led to case study visits, CV clicks or email clicks. A click records intent. Only a reply, interview or offer confirms a hiring outcome.

## Attribution examples

| Placement | URL |
| --- | --- |
| LinkedIn profile | `https://levyjr.com/pt?utm_source=linkedin&utm_medium=social&utm_campaign=professional_profile&utm_content=profile` |
| GitHub profile | `https://levyjr.com/pt?utm_source=github&utm_medium=referral&utm_campaign=professional_profile&utm_content=profile` |
| LinkedIn post | `https://levyjr.com/pt/projects/viralizaaigo-checkout?utm_source=linkedin&utm_medium=social&utm_campaign=technical_content&utm_content=post_webhooks_01` |
| Gupy application | `https://levyjr.com/pt?utm_source=gupy&utm_medium=referral&utm_campaign=job_application&utm_content=portfolio_field` |

## Short links

Use these on external sites only. They redirect once with HTTP 307 and supply all four campaign parameters. Visitors see the full URL after opening a link. The regular / route still redirects permanently to /pt and preserves query parameters.

| Placement | Path on https://levyjr.com |
| --- | --- |
| GitHub profile and profile README | `/github`, `/github-readme` |
| LinkedIn profile, Featured and About | `/linkedin`, `/linkedin-featured`, `/linkedin-about` |
| Portfolio link inside each CV | `/cv-pt`, `/cv-en` |
| Application portfolio field | `/apply/{platform}`, e.g. `/apply/gupy` or `/apply/glassdoor` |
| LinkedIn post about a case study | `/go/{project}` or `/go/{project}/{topic}` |
| LinkedIn posts leading to Viralizaaigo | `/go/webhooks`, `/go/webhook-retries`, `/go/webhook-security`, `/go/webhook-idempotency`, `/go/checkout`, `/go/payments` |
| LinkedIn post leading to FX Softwares | `/go/coolify` |
| LinkedIn posts leading to the homepage | `/go/{slug}`, e.g. `/go/portfolio` or `/go/analytics` |
| LinkedIn post leading to the project list | `/go/maintenance` |

Keep the existing PDF download links inside the portfolio. The CV shortcuts bring readers back to the portfolio. All destinations are Portuguese except /cv-en.

New links under /go and /apply work immediately without a deployment. Use one English slug made of lowercase letters and digits with single hyphens between words. Invalid slugs return 404.

- Use a unique /go slug for each LinkedIn post. For example, `/go/docker-compose` sets `linkedin / social`, campaign `technical_content` and content `post_docker_compose_01`. Reusing a link combines posts in GA4.
- Use the platform name for applications. For example, `/apply/greenhouse` sets `greenhouse / referral`, campaign `job_application` and content `portfolio_field`.
- A single /go segment resolves explicit aliases first, then Portuguese case study slugs, then /pt. Applications always lead to /pt.
- With two segments, the first must be a published Portuguese case study slug. Unknown projects return 404. The second segment is a free topic. For example, `/go/viralizaaigo-checkout/pix-integration` sets `utm_content=post_viralizaaigo_checkout__pix_integration_01`. The double underscore keeps the attribution distinct from a single long slug.

Share the short URL without query parameters. Avoid names, email addresses, application IDs and private details in URLs. Forwarded links retain their original attribution.

## Prompt para o bot

```text
Use https://levyjr.com como base e escolha o caminho conforme o contexto.

GitHub — /github para o perfil e /github-readme para o README.
LinkedIn — /linkedin para o perfil, /linkedin-featured para Destaques e /linkedin-about para Sobre.
Link do portfólio dentro do currículo — /cv-pt ou /cv-en.
Candidaturas — /apply/{plataforma}, como /apply/greenhouse.
Post geral no LinkedIn — /go/{assunto}, como /go/docker-compose.
Post sobre um projeto — /go/{projeto}/{assunto}, como /go/viralizaaigo-checkout/pix-integration.
Para apresentar o projeto inteiro, use /go/{projeto}.

Copie o identificador exato de /pt/projects/{projeto}. Os atuais são
viralizaaigo-checkout, fxsoftwares e marques-leao. Se não houver estudo
de caso, use o formato de post geral. Nunca invente um identificador de projeto.

Links gerais normalmente levam à página inicial. Estes assuntos já têm destino
próprio e só devem ser usados quando o destino corresponder ao texto.
- webhooks, webhook-retries, webhook-security, webhook-idempotency, checkout e payments → Viralizaaigo
- coolify → FX Softwares
- maintenance → lista de projetos

Crie assuntos em inglês com letras minúsculas, números e hífens simples.
Use um link diferente por publicação. Entregue a URL completa, sem UTMs.
O site gera os parâmetros automaticamente. Não inclua dados pessoais na URL.
```

## Before live collection

No ID means no GTM request, events or privacy control. Development builds ignore the ID. A production build with a valid ID loads GTM immediately after hydration unless this browser opted out or storage cannot be read. This is an opt-out design. It does not obtain consent.

Preliminary assessment based on the [ANPD balancing test](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/copy_of_guia_legitimo_interesse.pdf#page=29) and [cookie guide](https://www.gov.br/anpd/pt-br/centrais-de-conteudo/materiais-educativos-e-publicacoes/anonimizado___guia_de_cookies.pdf).

- Purpose. Compare public channels and improve the presentation of commercial work. Avoid individual visitor profiling.
- Necessity. Aggregate landing counts could answer where visits come from with less data. Session-level attribution adds the ability to connect a post to later actions. Persistent identifiers across visits need separate justification.
- Balance. Visitors may expect audience counts but may not expect Google identifiers, page URLs, referrers and device information to be processed abroad. Small audiences increase the risk of singling someone out. An opt-out on the privacy page cannot prevent the initial request.
- Decision. The current evidence alone does not establish legitimate interest for immediate GA4 collection. Keep the ID unset until the actual Google settings, processing terms, international transfers, retention, safeguards and lawful basis are documented. Verify the notice against production settings and add the confirmed legal basis before launch. If consent is needed, gate GTM before loading it and provide withdrawal before enabling the ID.

For a test use a private production build with test data. Set NEXT_PUBLIC_GTM_ID to the Web container ID (GTM-…) at build time, then run npm run build and npm start. Never use the GA4 measurement ID here. Omit the variable in preview deployments. Rebuild to change or remove it.

## Configure Google

1. Create one GA4 property and one Web stream for levyjr.com covering both locales. Copy its G-… measurement ID. Disable enhanced measurement including history-based page changes, file downloads and outbound clicks. The app supplies these interactions. Leave Google Signals, advertising links, user-provided data and User-ID off. Set both event and user data retention to two months, turn off the reset on new activity and enable email redaction.
2. Create one Web container in Tag Manager. The app already installs the container. Add a Google tag with the G-… ID on Initialization – All Pages. Set send_page_view, allow_google_signals and allow_ad_personalization_signals to boolean false. Use a Custom JavaScript variable returning false if needed. Do not add a second Google tag or a History Change trigger.
3. The app pushes messages to window.dataLayer. A GTM variable reads one field, a trigger matches an event and a tag sends the selected fields. Enable the built-in Event variable. Create Data Layer Variables (version 2) named exactly page_language, button_location, project_slug, cv_language and target_language.
4. Create a Custom Event trigger for portfolio_page_view. Attach a GA4 Event tag with the same G-… ID, event name page_view and parameter page_language set to {{page_language}}. The initial URL supplies UTMs. The app emits once per pathname, including back/forward navigation, and ignores query-only changes.
5. Create another Custom Event trigger with regex matching enabled. Use this exact expression.

```text
^(cv_download|email_click|linkedin_click|github_click|project_view|project_live_click|project_navigation|language_change)$
```

6. Attach a GA4 Event tag with the same G-… ID and event name {{Event}}. Map each of the five parameter names to its matching variable, for example project_slug to {{project_slug}}. Avoid forwarding the entire data layer, link URL or link text.
7. Register the five parameters as event-scoped custom dimensions under GA4 Admin → Custom definitions. Mark cv_download and email_click as key events. Review linkedin_click separately as a secondary signal.

| Event | Meaning and context |
| --- | --- |
| cv_download | CV link clicked, with file language and button location |
| email_click, linkedin_click, github_click | Contact or profile link clicked, with button location |
| project_view | Case study opened, including direct landings, with project slug |
| project_live_click | External project link clicked, with slug and button location |
| project_navigation | Previous or next case study clicked, with destination slug |
| language_change | Different locale selected, with original page language and target language |

## Verify before publishing

Use GTM Preview and Tag Assistant against the test build. Check GA4 DebugView with debug_mode enabled for testing only. Follow [Google’s SPA testing guidance](https://developers.google.com/analytics/devguides/collection/ga4/single-page-applications).

- Open a tagged URL through /. Confirm the 308 preserves all four UTMs. Expect one page_view per landing and route change. Test back, forward and a direct case study visit. Check page_location and page_referrer.
- Click the hero CV, footer CV, email, profiles, project and language links. Confirm one matching event per action. Check button_location, language and slug. Verify no stale project fields on later events and no email addresses in requests.
- Follow the Privacy Policy link in the footer and disable analytics on that page. Reload and verify no GTM or GA requests. This also excludes personal visits in that browser. To exclude yourself before the first tracked visit, run the following on the production origin before deployment.

```js
localStorage.setItem("portfolio.analytics.disabled", "true")
```

The preference is per origin and browser. Clearing site data resets it. Opting out prevents future loads and leaves existing cookies and historical data untouched. Use a separate browser profile to test. Publish a named container version only after review.

## Read results

Use Traffic acquisition for session source / medium and session campaign. In Explore, break down Session manual ad content by landing page and count sessions with each key event. Compare sessions with a CV click divided by total sessions for each post. Show the counts beside rates when traffic is small. Use an open funnel for project_view followed by cv_download or email_click so direct CV clicks remain visible. Compare page_language with cv_language. A post that prompted a profile visit will appear as the profile link if that is what the visitor clicked.
