# Bridge General Engineering website

Next.js website for Bridge General Engineering Consultant PLC, available in English, Amharic (አማርኛ) and Tigrinya (ትግርኛ).

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000. You are redirected to `/en`, `/am` or `/ti` based on your browser language (or the language you last picked in the switcher).

## Languages

| Language | Address | Text file |
| --- | --- | --- |
| English | `/en` | `src/i18n/dictionaries/en.ts` |
| Amharic | `/am` | `src/i18n/dictionaries/am.ts` |
| Tigrinya | `/ti` | `src/i18n/dictionaries/ti.ts` |

All page text lives in these three files. To change a sentence, edit it in each file. TypeScript reports an error if a language file is missing a piece of text that English has.

## Settings for deployment

Set this environment variable in your hosting provider (for example Vercel → Project → Settings → Environment Variables):

```
NEXT_PUBLIC_SITE_URL=https://your-real-domain.com
```

It is used for the sitemap (`/sitemap.xml`), `robots.txt`, and the language links that tell search engines which page is which language.

## Images

Photos in `public/images` are WebP files sized for the web (max 1920 px wide). When adding new photos, resize and convert them first, for example on https://squoosh.app, and keep each file under about 400 KB.
