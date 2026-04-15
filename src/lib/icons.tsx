import * as LucideIcons from "lucide-react";
import React from "react";

export function getIcon(iconName: string): React.ElementType {
  const Icon = LucideIcons[iconName as keyof typeof LucideIcons] as React.ElementType;
  if (!Icon) return LucideIcons.HelpCircle; // Fallback
  return Icon;
}
