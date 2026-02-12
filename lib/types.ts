export interface Profile {
  id: string;
  name: string;
  role: string;
  availableAsMentor: boolean;
  openToNetworking: boolean;
}

export interface Skill {
  id: string;
  name: string;
  level: "beginner" | "intermediate" | "advanced" | "expert";
  category: string;
}

export interface CatalogModule {
  uid: string;
  title: string;
  summary: string;
  url: string;
  duration_in_minutes: number;
  products: string[];
  subjects: string[];
  last_modified: string;
}

export interface LearningPath {
  title: string;
  description: string;
  modules: CatalogModule[];
  source: string;
}

export interface TrendingTopic {
  topic: string;
  count: number;
  recentModules: CatalogModule[];
}
