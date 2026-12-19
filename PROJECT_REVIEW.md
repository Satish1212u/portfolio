# Portfolio project review

Reviewed on 16 December 2026. The public GitHub inventory contained 23 repositories. Source snapshots and repository pages were accessible for all 23. Availability checks record the result at review time. They do not establish ongoing uptime or successful end-to-end use of external services.

## Catalog evidence

| Project | What informed the listing | External actions |
| --- | --- | --- |
| EdgeCDN Control Plane | cloud-cdn FastAPI routers, cache service, Dockerfiles, Go routes and React frontend. Redis publishes invalidations. The Go CDN proxy route is a placeholder, so the listing makes no claim of serving traffic. | GitHub only. The published Vercel URL returned 404. |
| SkillSetu | SkillSetu student routes, chat router and model service. Profiles include seeded data. | GitHub and the redirected SkillSetu site |
| Advanced AdBlocker & Privacy Shield | advanced-shileld manifest, rule manager and options UI | GitHub only |
| RailTrack India | Local railway app, providers, intent detector and agent service. Includes a mock provider. | No verified public URL |
| AI Email Assistant | Local n8n workflow definitions for Gmail classification and Telegram approval. No email was sent and no workflow was executed. | GitHub URL returned 404 |
| VaultMail | Local voulmail inbound route, adapters, Supabase table definitions, inbox service and polling hook. Mail delivery and hosted database state remain untested. | GitHub URL returned 404 |
| AtmosIQ | AtmosIQ weather service, Express routes and frontend package. Original portfolio image retained. | GitHub and the redirected AtmosIQ site |
| Jeeva AI | Jeeva-AI Telegram document handler, report and prescription parsers | GitHub and Telegram bot landing page. Bot responses untested. |
| HungerHub | hungerhub category and cart routes, Zustand store | GitHub and website |
| RakshaAI | RakshaAI frontend and Express analysis endpoint, plus rakshaai-frontend | Full repository and frontend site |
| MediCare | Medicare and synent-task7-medicare-satish share the clinic and appointment UI. Listed once. | Medicare repository and Netlify site |
| Zyvora Furnicher | Zyvora-Furnicher product, cart and checkout modules | GitHub only |
| Todo List Application | synent-task5-todoapp-satish task handlers and LocalStorage helpers | GitHub only |
| ScholarLine | scholarline service, sample and contact routes | GitHub and custom domain |
| Beauty Ecommerce | BEAUTY storefront routes and protected checkout | GitHub and website |

The other nine repositories reviewed were Airexaai, aivrachat, data-coolection, OIBSIP, Portfolio, portfoliosatishgupta, Satish-sp, Satish1212u and writing-web. They are outside the requested public selection.

## Maintenance

The shared catalog is in `src/data/projects.js`. The first six entries determine the featured set. Categories overlap, so their counts need not sum to the total. A missing URL suppresses its action in both card and dialog.

Seven captures in `public/projects` come from actual application interfaces rendered locally. The AI Email Assistant diagram represents workflow steps. The other seven visuals were already in the portfolio, including the Jeeva AI promotional graphic.

To restore a retired entry, use the original metadata in `archive/projects/projects.js`, adapt its category and image path to the current catalog format, and move its matching archived image back into public assets. Recheck links before publishing.
