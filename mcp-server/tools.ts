import { z } from "zod";

export const tools = [
  {
    name: "getProfile",
    description: "Get the current user profile (name, role, mentoring/networking preferences).",
    inputSchema: z.object({}),
  },
  {
    name: "updateProfile",
    description: "Update the user profile. Provide any fields to update.",
    inputSchema: z.object({
      name: z.string().optional().describe("User's display name"),
      role: z.string().optional().describe("User's role or job title"),
      availableAsMentor: z.boolean().optional().describe("Whether available as a mentor"),
      openToNetworking: z.boolean().optional().describe("Whether open to networking"),
    }),
  },
  {
    name: "addSkill",
    description: "Add a new skill to the user's skill matrix.",
    inputSchema: z.object({
      name: z.string().describe("Skill name"),
      level: z.enum(["beginner", "intermediate", "advanced", "expert"]).describe("Proficiency level"),
      category: z.string().optional().default("").describe("Skill category"),
    }),
  },
  {
    name: "listSkills",
    description: "List all skills in the user's skill matrix.",
    inputSchema: z.object({}),
  },
  {
    name: "generateLearningPath",
    description: "Generate a personalized learning path from Microsoft Learn based on user skills and role.",
    inputSchema: z.object({
      keywords: z.array(z.string()).optional().describe("Additional keywords to include in search. If omitted, uses profile role and skills."),
    }),
  },
  {
    name: "getTrendingTopics",
    description: "Get suggested learning topic areas based on recently updated content on Microsoft Learn.",
    inputSchema: z.object({
      days: z.number().optional().default(30).describe("Number of days to look back for recently updated content"),
    }),
  },
] as const;
