export type PortfolioItem = {
  id: string;
  title: string;
  description: string;
  youtubeId?: string;
  tags?: string[];
};

export const portfolio: PortfolioItem[] = [
  {
    id: 'sample-1',
    title: 'Portfolio sample 1',
    description:
      'Temporary placeholder embed — replace with a Warrior Play Design animation from Peter’s channel before soft launch.',
    youtubeId: 'caij2IvlaxI',
    tags: ['placeholder'],
  },
  {
    id: 'sample-2',
    title: 'Portfolio sample 2',
    description:
      'Temporary placeholder embed — replace with a Warrior Play Design animation from Peter’s channel before soft launch.',
    youtubeId: 'tQCrbpm1xck',
    tags: ['placeholder'],
  },
];

export function getVisiblePortfolio(
  items: PortfolioItem[] = portfolio,
): PortfolioItem[] {
  return items.filter((item) => Boolean(item.youtubeId?.trim()));
}
