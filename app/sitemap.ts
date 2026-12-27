import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = "https://www.blancoadvisory.com";
  const routes = [
    "",
    "/about",
    "/services",
    "/services/web-design",
    "/services/ai-visibility",
    "/services/technology",
    "/work",
    "/blanco-advisory",
    "/insights",
    "/pricing",
    "/contact",
    "/privacy",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.8,
  }));
}
