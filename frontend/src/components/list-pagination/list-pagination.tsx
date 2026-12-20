import clsx from 'clsx';
import Pagination from '@/components/pagination';
import css from './list-pagination.module.css';

interface ListPaginationProps {
  page: number;
  totalPages: number;
  onChange: (page: number) => void;
  className?: string;
}

export function ListPagination({ page, totalPages, onChange, className }: ListPaginationProps) {
  if (totalPages <= 1) return null;

  return (
    <div className={clsx(css.wrapper, className)}>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={onChange} />
    </div>
  );
}
