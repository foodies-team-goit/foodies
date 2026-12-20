import clsx from 'clsx';
import css from './pagination.module.css';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const SIBLING_COUNT = 1;
const ELLIPSIS = 'ellipsis';

type PageItem = number | `${typeof ELLIPSIS}-start` | `${typeof ELLIPSIS}-end`;

/** First, last and the pages around the current one; the gaps collapse into an ellipsis. */
const getPageItems = (currentPage: number, totalPages: number): PageItem[] => {
  // first + last + current + siblings + two gap slots
  const maxItems = SIBLING_COUNT * 2 + 5;
  if (totalPages <= maxItems) {
    return Array.from({ length: totalPages }, (_, index) => index + 1);
  }

  // Near an edge the window widens so the number of items stays constant.
  const edgeSize = SIBLING_COUNT * 2 + 3;
  let start = Math.max(2, currentPage - SIBLING_COUNT);
  let end = Math.min(totalPages - 1, currentPage + SIBLING_COUNT);
  if (currentPage <= edgeSize - SIBLING_COUNT - 1) {
    start = 2;
    end = edgeSize;
  } else if (currentPage >= totalPages - (edgeSize - SIBLING_COUNT - 2)) {
    start = totalPages - edgeSize + 1;
    end = totalPages - 1;
  }

  const middle = Array.from({ length: end - start + 1 }, (_, index) => start + index);
  return [
    1,
    ...(start > 2 ? [`${ELLIPSIS}-start` as const] : []),
    ...middle,
    ...(end < totalPages - 1 ? [`${ELLIPSIS}-end` as const] : []),
    totalPages,
  ];
};

const Pagination = ({ currentPage, totalPages, onPageChange }: PaginationProps) => {
  if (totalPages <= 1) return null;

  const items = getPageItems(currentPage, totalPages);

  return (
    <nav className={css.pagination} aria-label="Recipes pagination">
      {items.map((item) =>
        typeof item === 'number' ? (
          <button
            key={item}
            type="button"
            className={clsx(css.pageBtn, item === currentPage && css.active)}
            onClick={() => onPageChange(item)}
            aria-label={`Page ${item}`}
            aria-current={item === currentPage ? 'page' : undefined}
          >
            {item}
          </button>
        ) : (
          <span key={item} className={css.ellipsis} aria-hidden="true">
            …
          </span>
        ),
      )}
    </nav>
  );
};

export default Pagination;
