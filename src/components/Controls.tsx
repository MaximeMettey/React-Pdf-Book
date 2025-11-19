import React from 'react';

interface ControlsProps {
  currentPage: number;
  totalPages: number;
  zoom: number;
  onPrevPage: () => void;
  onNextPage: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onSearch?: (query: string) => void;
  enableSearch?: boolean;
}

export const Controls: React.FC<ControlsProps> = ({
  currentPage,
  totalPages,
  zoom,
  onPrevPage,
  onNextPage,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onSearch,
  enableSearch = false,
}) => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch && searchQuery) {
      onSearch(searchQuery);
    }
  };

  return (
    <div className="pdf-book-controls">
      <div className="pdf-book-controls-navigation">
        <button
          onClick={onPrevPage}
          disabled={currentPage <= 1}
          className="pdf-book-btn"
          aria-label="Previous page"
        >
          ‹
        </button>
        <span className="pdf-book-page-info">
          Page {currentPage} / {totalPages}
        </span>
        <button
          onClick={onNextPage}
          disabled={currentPage >= totalPages}
          className="pdf-book-btn"
          aria-label="Next page"
        >
          ›
        </button>
      </div>

      <div className="pdf-book-controls-zoom">
        <button onClick={onZoomOut} className="pdf-book-btn" aria-label="Zoom out">
          −
        </button>
        <span className="pdf-book-zoom-info">{Math.round(zoom * 100)}%</span>
        <button onClick={onZoomIn} className="pdf-book-btn" aria-label="Zoom in">
          +
        </button>
        <button onClick={onResetZoom} className="pdf-book-btn" aria-label="Reset zoom">
          Reset
        </button>
      </div>

      {enableSearch && (
        <div className="pdf-book-controls-search">
          <form onSubmit={handleSearch}>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="pdf-book-search-input"
            />
            <button type="submit" className="pdf-book-btn">
              Search
            </button>
          </form>
        </div>
      )}
    </div>
  );
};
