import { PackageOpen } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { Highlight } from '@/components/ui/highlight';
import { LoadMoreSentinel } from '@/components/ui/load-more-sentinel';
import { useTerminology } from '@/lib/terminology';
import { usePaginatedItemList } from './useItems';

interface LooseItemsSectionProps {
  /** The area whose loose items (items not in a box) are listed. */
  areaId: string;
  search?: string;
}

/** Read-only list of an area's loose items, shown under the box list when it is filtered to one area. */
export function LooseItemsSection({ areaId, search = '' }: LooseItemsSectionProps) {
  const { t } = useTranslation('items');
  const term = useTerminology();
  const { items, totalCount, isLoading, isLoadingMore, hasMore, loadMore } = usePaginatedItemList(
    search,
    'alpha',
    'asc',
    { areaId, loose: true },
  );

  if (isLoading && items.length === 0) return null;
  if (items.length === 0) return null;

  return (
    <section className="mt-6" aria-label={t('looseItems.section.title', { defaultValue: 'Loose items' })}>
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <h2 className="flex items-center gap-2 text-[15px] font-semibold text-[var(--text-primary)]">
          <PackageOpen className="h-4 w-4 text-[var(--text-tertiary)]" aria-hidden />
          {t('looseItems.section.title', { defaultValue: 'Loose items' })}
          <span className="text-[13px] font-normal text-[var(--text-tertiary)]">{totalCount}</span>
        </h2>
        <Link
          to={`/items?area_id=${encodeURIComponent(areaId)}&loose=true`}
          className="text-[13px] text-[var(--accent)] hover:underline"
        >
          {t('looseItems.section.manage', { defaultValue: 'Manage' })}
        </Link>
      </div>
      <p className="mb-2 text-[12px] text-[var(--text-tertiary)]">
        {t('looseItems.section.hint', {
          defaultValue: 'Items placed directly in this {{area}}, not in a {{bin}}.',
          area: term.area,
          bin: term.bin,
        })}
      </p>
      <ul className="flat-card overflow-hidden rounded-[var(--radius-md)]">
        {items.map((item, i) => (
          <li
            key={item.id}
            className={`flex items-center justify-between gap-3 px-3 py-2.5 text-[14px] ${i < items.length - 1 ? 'border-b border-[var(--border-subtle)]' : ''}`}
          >
            <span className="min-w-0 truncate text-[var(--text-primary)]">
              <Highlight text={item.name} query={search} />
            </span>
            {item.quantity != null && (
              <span className="shrink-0 text-[13px] text-[var(--text-tertiary)]">×{item.quantity}</span>
            )}
          </li>
        ))}
      </ul>
      <LoadMoreSentinel hasMore={hasMore} isLoadingMore={isLoadingMore} onLoadMore={loadMore} />
    </section>
  );
}
