import { describe, expect, it } from 'vitest';
import { getVisiblePortfolio, type PortfolioItem } from './portfolio';

describe('getVisiblePortfolio', () => {
  it('keeps items with youtubeId', () => {
    const items: PortfolioItem[] = [
      { id: '1', title: 'A', description: 'd', youtubeId: 'caij2IvlaxI' },
    ];
    expect(getVisiblePortfolio(items)).toHaveLength(1);
  });

  it('omits items without youtubeId', () => {
    const items: PortfolioItem[] = [
      { id: '1', title: 'A', description: 'd' },
      { id: '2', title: 'B', description: 'd', youtubeId: '' },
      { id: '3', title: 'C', description: 'd', youtubeId: 'tQCrbpm1xck' },
    ];
    expect(getVisiblePortfolio(items).map((i) => i.id)).toEqual(['3']);
  });
});
