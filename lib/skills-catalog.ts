export interface SkillSuggestion {
  name: string;
  category: string;
}

// Top 50 Microsoft / Azure / M365 tech skills with categories
export const SKILL_CATALOG: SkillSuggestion[] = [
  // Azure Cloud
  { name: "Azure Virtual Machines", category: "Azure Compute" },
  { name: "Azure Kubernetes Service (AKS)", category: "Azure Compute" },
  { name: "Azure Functions", category: "Azure Compute" },
  { name: "Azure App Service", category: "Azure Compute" },
  { name: "Azure Container Apps", category: "Azure Compute" },

  // Azure Data
  { name: "Azure SQL Database", category: "Azure Data" },
  { name: "Azure Cosmos DB", category: "Azure Data" },
  { name: "Azure Data Factory", category: "Azure Data" },
  { name: "Azure Synapse Analytics", category: "Azure Data" },
  { name: "Microsoft Fabric", category: "Azure Data" },

  // Azure AI
  { name: "Azure OpenAI Service", category: "Azure AI" },
  { name: "Azure AI Studio", category: "Azure AI" },
  { name: "Azure Cognitive Services", category: "Azure AI" },
  { name: "Azure Machine Learning", category: "Azure AI" },
  { name: "Copilot Studio", category: "Azure AI" },

  // Azure Infrastructure
  { name: "Azure Networking", category: "Azure Infrastructure" },
  { name: "Azure Storage", category: "Azure Infrastructure" },
  { name: "Azure Active Directory / Entra ID", category: "Azure Infrastructure" },
  { name: "Azure Monitor", category: "Azure Infrastructure" },
  { name: "Azure Resource Manager (ARM)", category: "Azure Infrastructure" },

  // Azure Security
  { name: "Microsoft Defender for Cloud", category: "Azure Security" },
  { name: "Azure Key Vault", category: "Azure Security" },
  { name: "Microsoft Sentinel", category: "Azure Security" },
  { name: "Azure Policy & Governance", category: "Azure Security" },
  { name: "Zero Trust Security", category: "Azure Security" },

  // Azure DevOps
  { name: "Azure DevOps", category: "DevOps & Development" },
  { name: "GitHub Actions", category: "DevOps & Development" },
  { name: "Infrastructure as Code (Bicep/Terraform)", category: "DevOps & Development" },
  { name: "CI/CD Pipelines", category: "DevOps & Development" },
  { name: "Azure API Management", category: "DevOps & Development" },

  // Microsoft 365
  { name: "Microsoft Teams Development", category: "Microsoft 365" },
  { name: "SharePoint Online", category: "Microsoft 365" },
  { name: "Microsoft Graph API", category: "Microsoft 365" },
  { name: "Power Automate", category: "Microsoft 365" },
  { name: "Power Apps", category: "Microsoft 365" },
  { name: "Power BI", category: "Microsoft 365" },
  { name: "Microsoft Intune", category: "Microsoft 365" },
  { name: "Exchange Online", category: "Microsoft 365" },
  { name: "Microsoft Viva", category: "Microsoft 365" },
  { name: "Microsoft Purview", category: "Microsoft 365" },

  // Development
  { name: "C# / .NET", category: "Development" },
  { name: "TypeScript", category: "Development" },
  { name: "Python", category: "Development" },
  { name: "SQL / T-SQL", category: "Development" },
  { name: "PowerShell", category: "Development" },

  // Certifications & Concepts
  { name: "Cloud Architecture", category: "Architecture & Design" },
  { name: "Microservices", category: "Architecture & Design" },
  { name: "Serverless Computing", category: "Architecture & Design" },
  { name: "Data Engineering", category: "Architecture & Design" },
  { name: "Solution Architecture", category: "Architecture & Design" },
];

// Map of related skills — when a user adds a skill, suggest these
const RELATED_SKILLS: Record<string, string[]> = {
  "Azure Virtual Machines": ["Azure Networking", "Azure Monitor", "Azure Storage", "Azure Active Directory / Entra ID"],
  "Azure Kubernetes Service (AKS)": ["Azure Container Apps", "CI/CD Pipelines", "Azure Networking", "Microservices"],
  "Azure Functions": ["Serverless Computing", "Azure API Management", "Azure Storage", "Azure Monitor"],
  "Azure App Service": ["CI/CD Pipelines", "Azure SQL Database", "Azure Active Directory / Entra ID", "Azure Monitor"],
  "Azure Container Apps": ["Azure Kubernetes Service (AKS)", "Microservices", "Azure Functions", "CI/CD Pipelines"],
  "Azure SQL Database": ["SQL / T-SQL", "Azure Data Factory", "Azure Synapse Analytics", "Power BI"],
  "Azure Cosmos DB": ["C# / .NET", "Azure Functions", "Cloud Architecture", "Azure API Management"],
  "Azure Data Factory": ["Azure Synapse Analytics", "Azure SQL Database", "Data Engineering", "Microsoft Fabric"],
  "Azure Synapse Analytics": ["Azure Data Factory", "Power BI", "SQL / T-SQL", "Data Engineering"],
  "Microsoft Fabric": ["Power BI", "Azure Data Factory", "Azure Synapse Analytics", "Data Engineering"],
  "Azure OpenAI Service": ["Azure AI Studio", "Python", "Azure Cognitive Services", "Copilot Studio"],
  "Azure AI Studio": ["Azure OpenAI Service", "Azure Machine Learning", "Python", "Azure Cognitive Services"],
  "Azure Cognitive Services": ["Azure OpenAI Service", "Azure AI Studio", "C# / .NET", "Python"],
  "Azure Machine Learning": ["Python", "Azure AI Studio", "Data Engineering", "Azure OpenAI Service"],
  "Copilot Studio": ["Power Automate", "Power Apps", "Microsoft Graph API", "Azure OpenAI Service"],
  "Azure Networking": ["Azure Virtual Machines", "Azure Kubernetes Service (AKS)", "Zero Trust Security", "Cloud Architecture"],
  "Azure Storage": ["Azure Virtual Machines", "Azure Functions", "Azure Data Factory", "Azure Key Vault"],
  "Azure Active Directory / Entra ID": ["Zero Trust Security", "Microsoft Graph API", "Azure Policy & Governance", "Microsoft Intune"],
  "Azure Monitor": ["Azure Virtual Machines", "Azure App Service", "Azure Kubernetes Service (AKS)", "PowerShell"],
  "Azure Resource Manager (ARM)": ["Infrastructure as Code (Bicep/Terraform)", "Azure Policy & Governance", "PowerShell", "Cloud Architecture"],
  "Microsoft Defender for Cloud": ["Microsoft Sentinel", "Azure Key Vault", "Zero Trust Security", "Azure Policy & Governance"],
  "Azure Key Vault": ["Azure Active Directory / Entra ID", "Microsoft Defender for Cloud", "Azure Policy & Governance", "C# / .NET"],
  "Microsoft Sentinel": ["Microsoft Defender for Cloud", "Azure Monitor", "Azure Active Directory / Entra ID", "PowerShell"],
  "Azure Policy & Governance": ["Azure Resource Manager (ARM)", "Microsoft Purview", "Cloud Architecture", "Solution Architecture"],
  "Zero Trust Security": ["Azure Active Directory / Entra ID", "Microsoft Defender for Cloud", "Microsoft Intune", "Azure Policy & Governance"],
  "Azure DevOps": ["CI/CD Pipelines", "GitHub Actions", "Infrastructure as Code (Bicep/Terraform)", "Azure App Service"],
  "GitHub Actions": ["Azure DevOps", "CI/CD Pipelines", "Infrastructure as Code (Bicep/Terraform)", "TypeScript"],
  "Infrastructure as Code (Bicep/Terraform)": ["Azure Resource Manager (ARM)", "Azure DevOps", "PowerShell", "Cloud Architecture"],
  "CI/CD Pipelines": ["Azure DevOps", "GitHub Actions", "Azure App Service", "Azure Kubernetes Service (AKS)"],
  "Azure API Management": ["Azure Functions", "Azure App Service", "Microservices", "C# / .NET"],
  "Microsoft Teams Development": ["Microsoft Graph API", "TypeScript", "SharePoint Online", "Power Apps"],
  "SharePoint Online": ["Microsoft Graph API", "Power Automate", "Microsoft Teams Development", "Power Apps"],
  "Microsoft Graph API": ["Microsoft Teams Development", "Azure Active Directory / Entra ID", "C# / .NET", "TypeScript"],
  "Power Automate": ["Power Apps", "SharePoint Online", "Copilot Studio", "Microsoft Graph API"],
  "Power Apps": ["Power Automate", "SharePoint Online", "Power BI", "Copilot Studio"],
  "Power BI": ["Azure Synapse Analytics", "Microsoft Fabric", "SQL / T-SQL", "Azure Data Factory"],
  "Microsoft Intune": ["Azure Active Directory / Entra ID", "Zero Trust Security", "Microsoft Defender for Cloud", "PowerShell"],
  "Exchange Online": ["Microsoft Graph API", "PowerShell", "Microsoft Purview", "Azure Active Directory / Entra ID"],
  "Microsoft Viva": ["Microsoft Teams Development", "SharePoint Online", "Microsoft Graph API", "Power Automate"],
  "Microsoft Purview": ["Azure Policy & Governance", "Azure SQL Database", "Microsoft Defender for Cloud", "Data Engineering"],
  "C# / .NET": ["Azure Functions", "Azure App Service", "Azure Cosmos DB", "TypeScript"],
  "TypeScript": ["Microsoft Teams Development", "GitHub Actions", "C# / .NET", "Microsoft Graph API"],
  "Python": ["Azure Machine Learning", "Azure OpenAI Service", "Azure AI Studio", "Data Engineering"],
  "SQL / T-SQL": ["Azure SQL Database", "Azure Synapse Analytics", "Power BI", "Azure Data Factory"],
  "PowerShell": ["Azure Resource Manager (ARM)", "Azure DevOps", "Microsoft Intune", "Azure Monitor"],
  "Cloud Architecture": ["Solution Architecture", "Azure Networking", "Microservices", "Serverless Computing"],
  "Microservices": ["Azure Kubernetes Service (AKS)", "Azure Container Apps", "Azure API Management", "Cloud Architecture"],
  "Serverless Computing": ["Azure Functions", "Azure Container Apps", "Cloud Architecture", "Azure API Management"],
  "Data Engineering": ["Azure Data Factory", "Microsoft Fabric", "Azure Synapse Analytics", "Python"],
  "Solution Architecture": ["Cloud Architecture", "Azure Policy & Governance", "Microservices", "Azure Networking"],
};

export function getRelatedSkills(existingSkillNames: string[]): SkillSuggestion[] {
  const existingSet = new Set(existingSkillNames.map((n) => n.toLowerCase()));
  const suggestionScores = new Map<string, number>();

  for (const skillName of existingSkillNames) {
    const related = RELATED_SKILLS[skillName] || [];
    for (const rel of related) {
      if (existingSet.has(rel.toLowerCase())) continue;
      suggestionScores.set(rel, (suggestionScores.get(rel) || 0) + 1);
    }
  }

  return Array.from(suggestionScores.entries())
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([name]) => {
      const catalogEntry = SKILL_CATALOG.find((s) => s.name === name);
      return { name, category: catalogEntry?.category || "Suggested" };
    });
}

export function autocompleteSkills(query: string, existingSkillNames: string[]): SkillSuggestion[] {
  if (!query.trim()) return [];
  const q = query.toLowerCase();
  const existingSet = new Set(existingSkillNames.map((n) => n.toLowerCase()));

  return SKILL_CATALOG
    .filter((s) => s.name.toLowerCase().includes(q) && !existingSet.has(s.name.toLowerCase()))
    .slice(0, 8);
}
