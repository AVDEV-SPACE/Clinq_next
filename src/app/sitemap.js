import { articles } from "@/components/Articole/articles/data/articles";
import { services } from "@/components/Servici/data/services";

const SITE_URL = "https://clinq-next.vercel.app";

export default function sitemap() {
  const staticRoutes = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/Servici`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/Despre-noi`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${SITE_URL}/articole`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/contact`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${SITE_URL}/programare`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${SITE_URL}/Prog-custom`, changeFrequency: "monthly", priority: 0.7 },
  ].map((route) => ({ ...route, lastModified: new Date() }));

  const serviceRoutes = services.map((service) => ({
    url: `${SITE_URL}/servicii/${service.slug}`,
    lastModified: new Date(service.date || Date.now()),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const articleRoutes = articles.map((article) => ({
    url: `${SITE_URL}/articole/${article.slug}`,
    lastModified: new Date(article.date || Date.now()),
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticRoutes, ...serviceRoutes, ...articleRoutes];
}
