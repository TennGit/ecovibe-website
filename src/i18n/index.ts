// Languages and URL helpers. English lives at the root, other languages under /nl/ and /zh/.

export const LANGS = ['en', 'nl', 'zh'] as const;
export type Lang = (typeof LANGS)[number];
export type L<T = string> = Record<Lang, T>;

export const SITE = 'https://www.ecovibe.space';

export const HTML_LANG: L = { en: 'en', nl: 'nl', zh: 'zh-Hans' };
export const OG_LOCALE: L = { en: 'en_US', nl: 'nl_NL', zh: 'zh_CN' };
export const LANG_NAME: L = { en: 'English', nl: 'Nederlands', zh: '中文' };
export const LANG_SHORT: L = { en: 'EN', nl: 'NL', zh: '中文' };

/** getStaticPaths entries for a page that exists in every language. */
export function langPaths() {
    return LANGS.map((lang) => ({ params: { lang: lang === 'en' ? undefined : lang }, props: { lang } }));
}

/** getStaticPaths entries for every language × item (e.g. one page per service). */
export function langItemPaths<T extends { slug: string }>(items: T[]) {
    return LANGS.flatMap((lang) =>
        items.map((item) => ({
            params: { lang: lang === 'en' ? undefined : lang, slug: item.slug },
            props: { lang, item },
        })),
    );
}

/** Site-relative URL for a path ('' = home, 'services/' etc.) in a language. */
export function href(lang: Lang, path = ''): string {
    return (lang === 'en' ? '/' : `/${lang}/`) + path;
}

export function abs(lang: Lang, path = ''): string {
    return SITE + href(lang, path);
}
