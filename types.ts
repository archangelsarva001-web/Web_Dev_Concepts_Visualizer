import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export interface FeatureDemoProps {
  isActive: boolean;
}

export interface Feature {
  id: string;
  title: string;
  description: string;
  theory: string;
  interaction: string;
  layman: string; // New field for simple explanation
  category: "UI/UX" | "Architecture" | "Performance" | "Interaction" | "Security";
  icon: LucideIcon;
  component: React.ComponentType<FeatureDemoProps>;
  codeSnippet: string;
  colSpan?: number; // For Bento grid layout (1 or 2)
}

export type FeatureMap = Record<string, Feature>;