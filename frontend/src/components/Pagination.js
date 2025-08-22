import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Pagination = ({ 
  currentPage, 
  totalPages, 
  onPageChange, 
  hasNext, 
  hasPrevious 
}) => {
  const generatePageNumbers = () => {
    const pages = [];
    const showPages = 5; 
    let startPage = Math.max(0, currentPage - Math.floor(showPages / 2));
    let endPage = Math.min(totalPages - 1, startPage + showPages - 1);

    if (endPage - startPage + 1 < showPages) {
      startPage = Math.max(0, endPage - showPages + 1);
    }

    for (let i = startPage; i <= endPage; i++) {
      pages.push(i);
    }

    return pages;
  };

  const pageNumbers = generatePageNumbers();

  return (
    <div className="pagination">
      <div className="pagination-info">
        <span>
          Page {currentPage + 1} of {totalPages}
        </span>
      </div>

      <div className="pagination-controls">
        {}
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={!hasPrevious}
          className="pagination-btn pagination-prev"
          aria-label="Previous page"
        >
          <ChevronLeft size={16} />
          Previous
        </button>

        {}
        <div className="pagination-numbers">
          {}
          {pageNumbers[0] > 0 && (
            <>
              <button
                onClick={() => onPageChange(0)}
                className="pagination-number"
              >
                1
              </button>
              {pageNumbers[0] > 1 && <span className="pagination-ellipsis">...</span>}
            </>
          )}

          {}
          {pageNumbers.map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => onPageChange(pageNum)}
              className={`pagination-number ${
                pageNum === currentPage ? 'active' : ''
              }`}
            >
              {pageNum + 1}
            </button>
          ))}

          {}
          {pageNumbers[pageNumbers.length - 1] < totalPages - 1 && (
            <>
              {pageNumbers[pageNumbers.length - 1] < totalPages - 2 && (
                <span className="pagination-ellipsis">...</span>
              )}
              <button
                onClick={() => onPageChange(totalPages - 1)}
                className="pagination-number"
              >
                {totalPages}
              </button>
            </>
          )}
        </div>

        {}
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={!hasNext}
          className="pagination-btn pagination-next"
          aria-label="Next page"
        >
          Next
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
};

export default Pagination;