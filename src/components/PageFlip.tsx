import React, { CSSProperties } from 'react';
import { Page } from './Page';
import { PageSource } from '../types';

interface PageFlipProps {
  pdfDocument?: any;
  pages?: PageSource[];
  currentPage: number;
  isFlipping: boolean;
  flipDirection: 'next' | 'prev';
  animationDuration: number;
  zoom: number;
  displayMode: 'single' | 'double';
}

export const PageFlip: React.FC<PageFlipProps> = ({
  pdfDocument,
  pages,
  currentPage,
  isFlipping,
  flipDirection,
  animationDuration,
  zoom,
  displayMode,
}) => {
  const getFlipStyle = (): CSSProperties => {
    if (!isFlipping) {
      return {};
    }

    const baseStyle: CSSProperties = {
      transition: `transform ${animationDuration}ms cubic-bezier(0.645, 0.045, 0.355, 1)`,
    };

    if (flipDirection === 'next') {
      return {
        ...baseStyle,
        transform: 'perspective(2000px) rotateY(-180deg)',
        transformOrigin: 'right center',
      };
    } else {
      return {
        ...baseStyle,
        transform: 'perspective(2000px) rotateY(180deg)',
        transformOrigin: 'left center',
      };
    }
  };

  const renderSinglePage = () => {
    const pageSource = pages?.find((p) => p.pageNumber === currentPage);

    return (
      <div className="pdf-book-page-container" style={getFlipStyle()}>
        <Page
          source={pageSource}
          pdfDocument={pdfDocument}
          pageNumber={currentPage}
          zoom={zoom}
          className="single-page"
        />
      </div>
    );
  };

  const renderDoublePage = () => {
    const leftPageNumber = currentPage % 2 === 0 ? currentPage - 1 : currentPage;
    const rightPageNumber = leftPageNumber + 1;

    const leftPageSource = pages?.find((p) => p.pageNumber === leftPageNumber);
    const rightPageSource = pages?.find((p) => p.pageNumber === rightPageNumber);

    return (
      <div className="pdf-book-double-page" style={getFlipStyle()}>
        <div className="pdf-book-page-left">
          {leftPageNumber >= 1 && (
            <Page
              source={leftPageSource}
              pdfDocument={pdfDocument}
              pageNumber={leftPageNumber}
              zoom={zoom}
              className="left-page"
            />
          )}
        </div>
        <div className="pdf-book-page-right">
          {pdfDocument && rightPageNumber <= pdfDocument.numPages && (
            <Page
              source={rightPageSource}
              pdfDocument={pdfDocument}
              pageNumber={rightPageNumber}
              zoom={zoom}
              className="right-page"
            />
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="pdf-book-flip-container">
      {displayMode === 'single' ? renderSinglePage() : renderDoublePage()}
    </div>
  );
};
