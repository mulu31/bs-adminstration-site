import { MetadataRoute } from "next";

// Production domain is not confirmed yet; keep it configurable in one place.
const baseUrl = "https://bishoftu.gov.et";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
    host: baseUrl,
  };
}
