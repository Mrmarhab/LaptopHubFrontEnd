import React from 'react';

interface PaginationProps {
  page: number;
  totalPages: number;
  onPageChange: (nextPage: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({ page, totalPages, onPageChange }) => {
  if (totalPages <= 1) return null;

  return (
    <nav
      aria-label="Pagination"
      className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-border-subtle"
    >
      <span className="text-sm text-muted tabular-nums">
        Page {page} of {totalPages}
      </span>
      <div className="flex items-center gap-2">
        <button
          type="button"
          disabled={page <= 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
          className="min-h-[40px] px-3 rounded-lg border border-border bg-surface text-navy text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-surface-subtle cursor-pointer"
        >
          Previous
        </button>
        {Array.from({ length: totalPages }, (_, idx) => idx + 1).map((pageNum) => (
          <button
            key={pageNum}
            type="button"
            onClick={() => onPageChange(pageNum)}
            aria-current={pageNum === page ? 'page' : undefined}
            className={`min-w-[40px] min-h-[40px] rounded-lg text-sm font-medium tabular-nums cursor-pointer ${
              pageNum === page
                ? 'bg-primary text-on-primary'
                : 'border border-border bg-surface text-navy hover:bg-surface-subtle'
            }`}
          >
            {pageNum}
          </button>
        ))}
        <button
          type="button"
          disabled={page >= totalPages}
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
          className="min-h-[40px] px-3 rounded-lg border border-border bg-surface text-navy text-sm font-medium disabled:opacity-40 disabled:cursor-not-allowed hover:bg-surface-subtle cursor-pointer"
        >
          Next
        </button>
      </div>
    </nav>
  );
};
