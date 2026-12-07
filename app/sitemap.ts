import { MetadataRoute } from "next";
import { defaultLocale, locales } from "@/lib/locale";

// Production domain is not confirmed yet; keep it configurable in one place.
const baseUrl = "https://bishoftu.gov.et";

const routes = ["", "/about", "/administration", "/development", "/discover", "/invest"];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return locales.flatMap((locale) =>
    routes.map((route) => ({
      url: `${baseUrl}/${locale}${route}/`,
      lastModified,
      changeFrequency: route === "" ? ("weekly" as const) : ("monthly" as const),
      priority: route === "" ? 1.0 : 0.8,
      alternates: {
        languages: {
          ...Object.fromEntries(
            locales.map((loc) => [loc, `${baseUrl}/${loc}${route}/`]),
          ),
          "x-default": `${baseUrl}/${defaultLocale}${route}/`,
        },
      },
    })),
  );
}
