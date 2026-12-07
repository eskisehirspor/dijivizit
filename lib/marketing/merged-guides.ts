/**
 * Guides folded into a money page because both competed for the same search
 * (Google split the ranking between them). next.config.ts 301s each slug to
 * its page; they stay out of the guide list, sitemap and internal links.
 */
export const MERGED_GUIDES: Record<string, string> = {
  "dijital-kartvizit-nasil-olusturulur": "/dijital-kartvizit-olustur",
  "dijital-kartvizit-nedir": "/dijital-kartvizit",
  "nfc-kartvizit-nedir": "/kartvizit",
  "nfc-kartvizit-nereden-alinir": "/kartvizit",
  "akilli-kartvizit-nedir": "/akilli-kartvizit",
};
