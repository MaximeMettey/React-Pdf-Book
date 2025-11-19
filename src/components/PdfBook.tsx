import React, { useEffect } from 'react';
import { PdfBookProps } from '../types';
import { useResponsive } from '../hooks/useResponsive';
import { useZoom } from '../hooks/useZoom';
import { usePdfLoader } from '../hooks/usePdfLoader';
import { usePageFlip } from '../hooks/usePageFlip';
import { PageFlip } from './PageFlip';
import { Controls } from './Controls';
import './PdfBook.css';

export const PdfBook: React.FC<PdfBookProps> = ({
  pdfUrl,
  pages,
  displayMode: propDisplayMode,
  responsiveConfig,
  enablePageTurn = true,
  animationDuration = 600,
  zoomConfig,
  enableSearch = false,
  width = '100%',
  height = '600px',
  className = '',
  onPageChange,
  onZoomChange,
  onSearchResult,
  showControls = true,
  showPageNumbers = true,
}) => {
  const { pdfDocument, numPages, loading, error } = usePdfLoader(pdfUrl);
  const responsiveDisplayMode = useResponsive(responsiveConfig);
  const { zoom, zoomIn, zoomOut, resetZoom } = useZoom(zoomConfig);

  const totalPages = pdfDocument ? numPages : pages?.length || 0;
  const { currentPage, isFlipping, flipDirection, nextPage, prevPage, goToPage } = usePageFlip(
    totalPages,
    enablePageTurn ? animationDuration : 0
  );

  const displayMode = propDisplayMode || responsiveDisplayMode;

  useEffect(() => {
    if (onPageChange) {
      onPageChange(currentPage);
    }
  }, [currentPage, onPageChange]);

  useEffect(() => {
    if (onZoomChange) {
      onZoomChange(zoom);
    }
  }, [zoom, onZoomChange]);

  const handleSearch = async (query: string) => {
    if (!pdfDocument || !onSearchResult) return;

    const results = [];
    for (let i = 1; i <= numPages; i++) {
      try {
        const page = await pdfDocument.getPage(i);
        const textContent = await page.getTextContent();
        const text = textContent.items.map((item: any) => item.str).join(' ');

        if (text.toLowerCase().includes(query.toLowerCase())) {
          results.push({
            pageNumber: i,
            text: text.substring(0, 200),
            position: { x: 0, y: 0 },
          });
        }
      } catch (err) {
        console.error(`Error searching page ${i}:`, err);
      }
    }

    onSearchResult(results);
  };

  if (loading) {
    return <div className="pdf-book-loading">Loading PDF...</div>;
  }

  if (error) {
    return <div className="pdf-book-error">Error: {error}</div>;
  }

  if (!pdfDocument && !pages) {
    return <div className="pdf-book-error">No PDF or pages provided</div>;
  }

  return (
    <div
      className={`pdf-book ${className}`}
      style={{
        width: typeof width === 'number' ? `${width}px` : width,
        height: typeof height === 'number' ? `${height}px` : height,
      }}
    >
      {showControls && (
        <Controls
          currentPage={currentPage}
          totalPages={totalPages}
          zoom={zoom}
          onPrevPage={prevPage}
          onNextPage={nextPage}
          onZoomIn={zoomIn}
          onZoomOut={zoomOut}
          onResetZoom={resetZoom}
          onSearch={enableSearch ? handleSearch : undefined}
          enableSearch={enableSearch}
        />
      )}

      <div className="pdf-book-viewer">
        <PageFlip
          pdfDocument={pdfDocument}
          pages={pages}
          currentPage={currentPage}
          isFlipping={isFlipping && enablePageTurn}
          flipDirection={flipDirection}
          animationDuration={animationDuration}
          zoom={zoom}
          displayMode={displayMode}
        />
      </div>

      {showPageNumbers && (
        <div className="pdf-book-page-numbers">
          {Array.from({ length: totalPages }, (_, i) => i + 1).map((pageNum) => (
            <button
              key={pageNum}
              onClick={() => goToPage(pageNum)}
              className={`pdf-book-page-number ${
                pageNum === currentPage ? 'active' : ''
              }`}
            >
              {pageNum}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
