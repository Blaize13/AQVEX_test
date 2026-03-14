import React from "react";
import styles from "./styles.module.scss";
import arrowLeft from "../../assets/icons/arrowLeft.svg";
import arrowRight from "../../assets/icons/arrowRight.svg";

interface PaginationProps {
  totalItems: number;
  itemsPerPage: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}

export const Pagination: React.FC<PaginationProps> = ({
  totalItems,
  itemsPerPage,
  currentPage,
  onPageChange,
}) => {
  const totalPages = Math.ceil(totalItems / itemsPerPage);
  if (totalPages === 0) return null;

  const getPageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPages; i++) {
      if (i === totalPages - 1 && totalPages > 5) {
        pages.push("dots");
      } else if (i === totalPages && totalPages > 5) {
        pages.push(i);
      } else if (i <= 3 || i === totalPages) {
        pages.push(i);
      }
    }
    return pages;
  };

  const handlePrev = () => {
    if (currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className={styles.paginationWrapper}>
      <img
        src={arrowLeft}
        alt="prev"
        className={styles.arrow}
        onClick={handlePrev}
      />
      <div className={styles.pages}>
        {getPageNumbers().map((p, idx) =>
          p === "dots" ? (
            <div key={idx} className={`${styles.pageBlock} ${styles.dots}`}>
              ...
            </div>
          ) : (
            <div
              key={idx}
              className={`${styles.pageBlock} ${
                p === currentPage ? styles.active : ""
              }`}
              onClick={() => onPageChange(Number(p))}
            >
              {p}
            </div>
          )
        )}
      </div>
      <img
        src={arrowRight}
        alt="next"
        className={styles.arrow}
        onClick={handleNext}
      />
    </div>
  );
};