import type { Availability, QuickFact } from '@/features/about/types/about';

export const AVAILABILITY: Availability = {
  note: 'Open to opportunities',
};

export const QUICK_FACTS: readonly QuickFact[] = [
  { label: 'Location', value: 'Surabaya, Indonesia' },
  { label: 'Focus', value: 'Backend Systems & APIs' },
] as const;

export const PRIMARY_LANGUAGES = ['Go', 'TypeScript', 'JavaScript'] as const;
