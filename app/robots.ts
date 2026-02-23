import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/vault-9x7k2m-admin"],
      },
    ],
    sitemap: "https://measumdevs.site/sitemap.xml",
  };
}
