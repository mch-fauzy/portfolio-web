import type { Metric, ProfileImage } from "@/features/hero/types/hero.types";

export const heroMetrics: readonly Metric[] = [
  {
    label: "Integrated systems",
    value: "5+",
    description: "critical logistics and human resources platforms shipped end-to-end",
  },
  {
    label: "API performance",
    value: "<200ms",
    description: "median response time after caching and query tuning",
  },
  {
    label: "Team enablement",
    value: "3 squads",
    description: "supported with reusable backend foundations and documentation",
  },
];

export const heroProfileImage: ProfileImage = {
  src: "/images/muchamad-fauzy.webp",
  width: 500,
  height: 500,
  alt: "Portrait of Muchamad Fauzy",
};
