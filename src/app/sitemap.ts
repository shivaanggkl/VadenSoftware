import type { MetadataRoute } from "next";

const baseUrl = "https://vadensoftware.com";
const routes = ["", "/about", "/products", "/retake-party",
  "/airport-chaos", "/airport-chaos/support", "/airport-chaos/privacy",
  "/airport-chaos/terms", "/support", "/contact", "/privacy"];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route, index) => ({
    url: `${baseUrl}${route}`,
    changeFrequency: index === 0 ? "monthly" : "yearly",
    priority: index === 0 ? 1 : route === "/products" ? 0.9 : 0.7,
  }));
}
