import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { LooseItemsSection } from '../LooseItemsSection';

vi.mock('../useItems', () => ({ usePaginatedItemList: vi.fn() }));
vi.mock('@/lib/terminology', () => ({ useTerminology: () => ({ area: 'area', bin: 'bin' }) }));

import { usePaginatedItemList } from '../useItems';

function mockList(items: Array<{ id: string; name: string; quantity: number | null }>) {
  vi.mocked(usePaginatedItemList).mockReturnValue({
    items: items.map((i) => ({ ...i, bin_id: null, bin_name: null, bin_icon: null, bin_color: null, area_id: 'a1', area_name: 'Garage' })),
    totalCount: items.length,
    isLoading: false,
    isLoadingMore: false,
    hasMore: false,
    loadMore: vi.fn(),
  } as ReturnType<typeof usePaginatedItemList>);
}

function renderSection() {
  return render(
    <MemoryRouter>
      <LooseItemsSection areaId="a1" search="" />
    </MemoryRouter>,
  );
}

describe('LooseItemsSection', () => {
  beforeEach(() => vi.clearAllMocks());

  it('queries loose items for the area', () => {
    mockList([]);
    renderSection();
    expect(usePaginatedItemList).toHaveBeenCalledWith('', 'alpha', 'asc', { areaId: 'a1', loose: true });
  });

  it('lists loose items with quantity and links to the filtered Items page', () => {
    mockList([
      { id: 'i1', name: 'Ladder', quantity: null },
      { id: 'i2', name: 'Paint', quantity: 3 },
    ]);
    renderSection();
    expect(screen.getByText('Ladder')).toBeInTheDocument();
    expect(screen.getByText('×3')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /manage/i })).toHaveAttribute('href', '/items?area_id=a1&loose=true');
  });

  it('renders nothing when the area has no loose items', () => {
    mockList([]);
    const { container } = renderSection();
    expect(container).toBeEmptyDOMElement();
  });
});
