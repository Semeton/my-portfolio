# semeton.xyz

Personal site of Semeton Balogun, a backend engineer working in applied AI.

Live site: [https://semeton.xyz](https://semeton.xyz)

## Stack

- Next.js 15 (App Router) with static export (`output: "export"`, built to `out/`)
- React 19, TypeScript
- Tailwind CSS 3 with theme tokens in [app/globals.css](app/globals.css); the accent colour is the `--brand` variable
- next-themes for light and dark mode
- Inter via `next/font`

## Pages

| Route | Source | Content |
|---|---|---|
| `/` | [app/page.tsx](app/page.tsx) | First-person account of the work and how to get in touch, with recent essays on the left |
| `/work` | [app/work/page.tsx](app/work/page.tsx) | Full work history |
| `/projects/<slug>` | [app/projects/[slug]/page.tsx](app/projects/[slug]/page.tsx) | Case studies, written as Business goal / Context / Decisions / Result |
| `/writing` | [app/writing/page.tsx](app/writing/page.tsx) | Essays, by date |
| `/about` | [app/about/page.tsx](app/about/page.tsx) | Nursing, design, the move into software, and the health campaign work now |

## Where the content lives

| To change | Edit |
|---|---|
| Home page text | [components/letter.tsx](components/letter.tsx) |
| Name, title line and tabs | [components/site-nav.tsx](components/site-nav.tsx), [components/tabs.tsx](components/tabs.tsx) |
| The two-column frame | [components/subpage.tsx](components/subpage.tsx), [components/row.tsx](components/row.tsx) |
| Work history | [components/experience.tsx](components/experience.tsx) |
| Case studies and shared essay links | [lib/case-studies.ts](lib/case-studies.ts) |
| Writing list (Writing page and home page) | [components/writing.tsx](components/writing.tsx) |
| About page | [components/background.tsx](components/background.tsx) |
| Page title, description, structured data | [app/layout.tsx](app/layout.tsx) |
| Sitemap | [app/sitemap.ts](app/sitemap.ts) (case-study URLs are generated from `lib/case-studies.ts`) |

Adding an entry to `caseStudies` in `lib/case-studies.ts` creates a new `/projects/<slug>` page and sitemap entry at build time.

## Development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export to out/
```

Stop `npm run dev` before running `npm run build`: both write to `.next/`, and running them together breaks the dev server until `.next/` is deleted.

## Deployment

The site is a static export hosted on Hostinger, which serves the `gh-pages` branch.

- `npm run deploy` builds the site and pushes `out/` to `gh-pages`.
- [public/.htaccess](public/.htaccess) maps `/work` to `work.html`, so reloading a page doesn't give a 404. Edit it here, not on the server, because each deploy replaces the server's files. The deploy script needs `--dotfiles`, or `gh-pages` leaves this file out.
- [.github/workflows/setup-node/publish.yml](.github/workflows/setup-node/publish.yml) is not used. GitHub only runs workflow files placed directly in `.github/workflows/`.

## Résumé

The PDF linked from the site is `public/semeton-balogun-resume.pdf`. Its source is [docs/resume/resume.html](docs/resume/resume.html). After editing the source, regenerate the PDF with headless Chrome:

```bash
bash docs/resume/build.sh
```

The résumé repeats facts from the site (work history, case studies), so update both together.

## Images

- `public/og-image.png` is the 1200×630 social sharing image.
- Photos in `public/images/` are resized and have their EXIF/GPS metadata stripped before publishing.

## License

MIT License

Copyright (c) 2025 Semeton Balogun

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
