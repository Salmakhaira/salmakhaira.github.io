# salmakhaira.github.io — Portfolio v2

Personal portfolio of Salma Khaira Almuna, Data Analyst & BI Developer.
Next.js (static export) + Tailwind CSS, deployed to GitHub Pages.

## Run it locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in ./out
```

## Where things live

| What | File |
|---|---|
| Name, intro, links, experience, stats, certifications, tools | `lib/site.ts` |
| Projects (one file each) | `content/projects/*.mdx` |
| Screenshots | `public/images/projects/<slug>/…` |
| CV | `public/CV_Salma_Khaira_Almuna.pdf` (`CV-GRADUATE-SALMA.pdf` is a copy kept so old links still work) |
| Colours | `app/globals.css` → `@theme` (`--color-accent` is the amber) |

## Add or update a project

1. Create `content/projects/<slug>.mdx`. The file name becomes the URL: `/projects/<slug>/`.
2. Fill in the frontmatter:

```yaml
---
title: Sales Forecasting Model
summary: One sentence for the cards.            # keep it under ~200 characters
category: Machine Learning                       # Business Intelligence | Data Analytics | Data Automation | Machine Learning | Data & Web
tags: [Data Analytics]                           # extra filters it should appear under
year: "2024"                                     # "" if unknown
status: In progress                              # optional
domain: Retail                                   # optional, never a company name
order: 11                                        # position on All Projects
featured: 5                                      # optional: shows it on the homepage
tools: [Python, scikit-learn]
glance:                                          # optional "at a glance" cards
  problem: …
  did: …
  result: …
stats:                                           # optional amber number strip
  - { v: "92%", l: "accuracy on the test set" }  # quote any text that contains a comma
highlight: { v: "92%", l: accuracy }             # optional, for homepage cards
links:
  - { label: GitHub, href: "https://github.com/…" }
visual: { type: image, src: /images/projects/sales-forecasting/cover.png, alt: "Dashboard overview" }
---
```

3. Leave the body empty for a short project page, or write a case study with these blocks:

```mdx
<Section n="01" eyebrow="Problem & objectives" title="Plain part," em="italic part">

Normal paragraphs work here. **Bold** too.

<Tools items={["Python", "SQL"]} />
<BeforeAfter before={["Old step", "Old step"]} after={["New step", "New step"]} />
<Decisions items={[{ h: "Title", p: "Text" }]} />
<Figures>
  <Figure src="/images/projects/<slug>/1.png" alt="…" caption="…" />
</Figures>

</Section>

<Section n="03" eyebrow="Results" title="What we" em="found" dark>
<Results items={[{ v: "50.7%", text: "of deliveries on time." }]} />
<Bars title="…" max={5} items={[{ label: "A", value: 4.2 }]} />
<Table head={["Risk", "Fix"]} rows={[["…", "…"]]} />
<Cards items={["…", "…", "…"]} />
<Note>Small explanatory note.</Note>
</Section>
```

Every section is optional — use only what the project needs.

### Replacing a mock with a real screenshot

Projects currently show illustrative mocks (labelled "dummy data") or dashed placeholders.
Put the image in `public/images/projects/<slug>/` and set
`visual: { type: image, src: /images/projects/<slug>/cover.png, alt: "…" }`,
or pass `src` to a `<Figure>` in the body. Screenshots of internship work must use dummy or anonymised data.

## Deploy

The workflow in `.github/workflows/deploy.yml` builds and publishes on every push to `main`.
One-time setup in the GitHub repo: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

Old links `taco.html` and `british-airways.html` redirect to the new project pages.
