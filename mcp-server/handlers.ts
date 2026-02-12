import { getProfile, updateProfile, addSkill, listSkills } from "../lib/store";
import { searchModules, getTrendingTopics } from "../lib/catalog";

export async function handleTool(name: string, args: Record<string, unknown>): Promise<unknown> {
  switch (name) {
    case "getProfile":
      return getProfile();

    case "updateProfile":
      return updateProfile(args as Parameters<typeof updateProfile>[0]);

    case "addSkill":
      return addSkill(args as Parameters<typeof addSkill>[0]);

    case "listSkills":
      return listSkills();

    case "generateLearningPath": {
      const keywords = (args.keywords as string[] | undefined) || [];
      if (keywords.length === 0) {
        const profile = getProfile();
        const skills = listSkills();
        keywords.push(...skills.map((s) => s.name));
        if (profile.role) keywords.push(profile.role);
      }
      if (keywords.length === 0) {
        return { error: "No skills or role set. Add skills or set a role first." };
      }
      return searchModules(keywords);
    }

    case "getTrendingTopics": {
      const days = (args.days as number) || 30;
      return getTrendingTopics(days);
    }

    default:
      return { error: `Unknown tool: ${name}` };
  }
}
