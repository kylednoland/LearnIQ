import type { CatalogModule, LearningPath, TrendingTopic } from "./types";

const CATALOG_API = "https://learn.microsoft.com/api/catalog/";

interface CatalogResponse {
  modules: CatalogModule[];
  learningPaths: Array<{
    uid: string;
    title: string;
    summary: string;
    url: string;
    duration_in_minutes: number;
    products: string[];
    subjects: string[];
    last_modified: string;
    modules: string[];
  }>;
}

async function fetchCatalog(params: Record<string, string> = {}): Promise<CatalogResponse> {
  const url = new URL(CATALOG_API);
  for (const [key, value] of Object.entries(params)) {
    url.searchParams.set(key, value);
  }
  const res = await fetch(url.toString());
  if (!res.ok) {
    throw new Error(`Catalog API error: ${res.status} ${res.statusText}`);
  }
  return res.json() as Promise<CatalogResponse>;
}

export async function searchModules(keywords: string[]): Promise<LearningPath> {
  const data = await fetchCatalog({ type: "modules" });

  const query = keywords.map((k) => k.toLowerCase());
  const scored = data.modules
    .map((m) => {
      const text = `${m.title} ${m.summary} ${(m.products || []).join(" ")} ${(m.subjects || []).join(" ")}`.toLowerCase();
      const score = query.reduce((acc, kw) => acc + (text.includes(kw) ? 1 : 0), 0);
      return { module: m, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 10);

  return {
    title: `Learning path for: ${keywords.join(", ")}`,
    description: `Curated modules from Microsoft Learn matching your skills and goals.`,
    modules: scored.map((item) => item.module),
    source: "Microsoft Learn Catalog API",
  };
}

export async function getTrendingTopics(days: number = 30): Promise<TrendingTopic[]> {
  const since = new Date();
  since.setDate(since.getDate() - days);
  const sinceStr = since.toISOString().split("T")[0];

  const data = await fetchCatalog({
    type: "modules",
    last_modified: `gte ${sinceStr}`,
  });

  const recentModules = data.modules
    .sort((a, b) => new Date(b.last_modified).getTime() - new Date(a.last_modified).getTime());

  // Aggregate by product/subject tags
  const topicMap = new Map<string, CatalogModule[]>();
  for (const mod of recentModules) {
    const tags = [...(mod.products || []), ...(mod.subjects || [])];
    for (const tag of tags) {
      if (!tag) continue;
      const existing = topicMap.get(tag) || [];
      existing.push(mod);
      topicMap.set(tag, existing);
    }
  }

  return Array.from(topicMap.entries())
    .map(([topic, modules]) => ({
      topic,
      count: modules.length,
      recentModules: modules.slice(0, 5),
    }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 20);
}
