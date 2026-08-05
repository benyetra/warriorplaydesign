export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  youtubeId?: string;
  /** ISO-8601 datetime with timezone (required for Google VideoObject). */
  uploadDate?: string;
  tags?: string[];
};

export const portfolio: PortfolioItem[] = [
  {
    id: '16-knife-vs-6-front',
    title: '16 Knife vs 6 Front',
    description:
      'Offensive concept animation showing 16 Knife against a 6-front look.',
    youtubeId: 'T7sNXNfmVag',
    uploadDate: '2026-08-04T10:13:05-07:00',
    tags: ['offense'],
  },
  {
    id: 'wall-vs-5',
    title: 'Wall vs 5',
    description:
      'Defensive wall concept visualized against a 5-man front.',
    youtubeId: 'axan4-uFwik',
    uploadDate: '2026-08-04T10:28:09-07:00',
    tags: ['defense'],
  },
  {
    id: 'iso-vs-5-3-v1',
    title: 'ISO vs 5 3 V1',
    description:
      'ISO concept animation versus a 5-3 look.',
    youtubeId: 'EyWmjBSDQzs',
    uploadDate: '2026-08-04T10:30:03-07:00',
    tags: ['offense'],
  },
];

export function getVisiblePortfolio(
  items: PortfolioItem[] = portfolio,
): PortfolioItem[] {
  return items.filter((item) => Boolean(item.youtubeId?.trim()));
}
