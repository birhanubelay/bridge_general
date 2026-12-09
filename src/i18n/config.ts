export const locales = ["en", "am", "ti"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

export const localeCookie = "NEXT_LOCALE";

/** Short label shown in the language switcher. */
export const localeLabels: Record<Locale, string> = {
  en: "EN",
  am: "አማ",
  ti: "ትግ",
};

/** Full language name, used for screen readers and the switcher options. */
export const localeNames: Record<Locale, string> = {
  en: "English",
  am: "አማርኛ",
  ti: "ትግርኛ",
};

/** Open Graph locale codes for social sharing previews. */
export const ogLocales: Record<Locale, string> = {
  en: "en_US",
  am: "am_ET",
  ti: "ti_ET",
};

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** Public address of the deployed site. Set NEXT_PUBLIC_SITE_URL in your hosting settings. */
export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

/** Canonical and alternate-language links for a page path such as "" or "/about". */
export function alternatesFor(locale: Locale, path: string) {
  return {
    canonical: `/${locale}${path}`,
    languages: {
      ...Object.fromEntries(locales.map((l) => [l, `/${l}${path}`])),
      "x-default": `/${defaultLocale}${path}`,
    },
  };
}
