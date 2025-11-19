import { useState, useCallback } from 'react';

export const usePageFlip = (totalPages: number, animationDuration: number = 600) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [isFlipping, setIsFlipping] = useState(false);
  const [flipDirection, setFlipDirection] = useState<'next' | 'prev'>('next');

  const goToPage = useCallback(
    (pageNumber: number) => {
      if (pageNumber < 1 || pageNumber > totalPages || isFlipping) return;

      const direction = pageNumber > currentPage ? 'next' : 'prev';
      setFlipDirection(direction);
      setIsFlipping(true);

      setTimeout(() => {
        setCurrentPage(pageNumber);
        setIsFlipping(false);
      }, animationDuration);
    },
    [currentPage, totalPages, isFlipping, animationDuration]
  );

  const nextPage = useCallback(() => {
    if (currentPage < totalPages) {
      goToPage(currentPage + 1);
    }
  }, [currentPage, totalPages, goToPage]);

  const prevPage = useCallback(() => {
    if (currentPage > 1) {
      goToPage(currentPage - 1);
    }
  }, [currentPage, goToPage]);

  return {
    currentPage,
    isFlipping,
    flipDirection,
    nextPage,
    prevPage,
    goToPage,
  };
};
