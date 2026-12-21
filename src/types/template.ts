export interface TemplateItem {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  styleTag: string;
  targetAudience: string;
  colorScheme: {
    primary: string;
    secondary: string;
    accent: string;
    bgStyle: string;
  };
  features: string[];
  keyStrengths: string[];
  mockupType: "desktop" | "mobile" | "split";
  badge?: string;
  previewUrl?: string;
}
