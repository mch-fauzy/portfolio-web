import type { Availability, QuickFact } from "@/features/about/types/about.types";

export const availability: Availability = {
  note: "Open to opportunities",
};

export const quickFacts: readonly QuickFact[] = [
  { label: "Location", value: "Surabaya, Indonesia" },
  { label: "Focus", value: "Backend Systems & APIs" },
] as const;

export const primaryLanguages = ["Go", "TypeScript", "JavaScript"] as const;
