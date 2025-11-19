export type PageFormat = 'pdf' | 'image' | 'html' | 'svg';

export type DisplayMode = 'single' | 'double';

export interface PageSource {
  format: PageFormat;
  content: string | HTMLElement;
  pageNumber: number;
}

export interface ResponsiveConfig {
  mobile?: {
    displayMode?: DisplayMode;
    maxWidth?: number;
  };
  tablet?: {
    displayMode?: DisplayMode;
    minWidth?: number;
    maxWidth?: number;
  };
  desktop?: {
    displayMode?: DisplayMode;
    minWidth?: number;
  };
}

export interface ZoomConfig {
  min?: number;
  max?: number;
  step?: number;
  default?: number;
}

export interface SearchResult {
  pageNumber: number;
  text: string;
  position: {
    x: number;
    y: number;
  };
}

export interface PdfBookProps {
  // Source du document
  pdfUrl?: string;
  pages?: PageSource[];

  // Configuration d'affichage
  displayMode?: DisplayMode;
  responsiveConfig?: ResponsiveConfig;

  // Animation
  enablePageTurn?: boolean;
  animationDuration?: number;

  // Zoom
  zoomConfig?: ZoomConfig;

  // Recherche
  enableSearch?: boolean;

  // Style
  width?: string | number;
  height?: string | number;
  className?: string;

  // Callbacks
  onPageChange?: (pageNumber: number) => void;
  onZoomChange?: (zoom: number) => void;
  onSearchResult?: (results: SearchResult[]) => void;

  // Options supplémentaires
  showControls?: boolean;
  showPageNumbers?: boolean;
  showThumbnails?: boolean;
}

export interface PageFlipAnimationProps {
  isFlipping: boolean;
  direction: 'next' | 'prev';
  duration: number;
}
