import { useCallback, useMemo } from "react";

type PaginationProps = {
  currentPage: number;
  onPageChange: (page: number) => void;
  pages?: number;
};

export default function Pagination({
  currentPage,
  onPageChange,
  pages = 3,
}: PaginationProps) {
  const totalPages = pages;

  const handlePrev = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (currentPage > 1) {
        onPageChange(currentPage - 1);
      }
    },
    [currentPage, onPageChange]
  );

  const handleNext = useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      if (currentPage < totalPages) {
        onPageChange(currentPage + 1);
      }
    },
    [currentPage, totalPages, onPageChange]
  );

  const pageNumbers = useMemo(() => {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }, [totalPages]);
  return (
    <>
      <li>
        <a href="#" onClick={handlePrev} aria-label="Previous Page">
          <i className="icon-CaretLeft" />
        </a>
      </li>

      {pageNumbers.map((page) => (
        <li key={page} className={currentPage == page ? "active" : ""}>
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onPageChange(page);
            }}
            aria-current={currentPage == page ? "page" : undefined}
          >
            {page}
          </a>
        </li>
      ))}

      <li>
        <a href="#" onClick={handleNext} aria-label="Next Page">
          <i className="icon-CaretRight" />
        </a>
      </li>
    </>
  );
}
