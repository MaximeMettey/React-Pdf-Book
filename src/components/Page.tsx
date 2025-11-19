import React, { useEffect, useRef, useState } from 'react';
import { PageSource, PageFormat } from '../types';

interface PageProps {
  source?: PageSource;
  pdfDocument?: any;
  pageNumber: number;
  zoom: number;
  className?: string;
}

export const Page: React.FC<PageProps> = ({
  source,
  pdfDocument,
  pageNumber,
  zoom,
  className = '',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [pageContent, setPageContent] = useState<string | null>(null);

  useEffect(() => {
    if (source) {
      // Handle custom page sources
      if (source.format === 'html' || source.format === 'svg') {
        setPageContent(typeof source.content === 'string' ? source.content : '');
      } else if (source.format === 'image') {
        setPageContent(source.content as string);
      }
    } else if (pdfDocument && canvasRef.current) {
      // Render PDF page
      const renderPage = async () => {
        try {
          const page = await pdfDocument.getPage(pageNumber);
          const viewport = page.getViewport({ scale: zoom });
          const canvas = canvasRef.current!;
          const context = canvas.getContext('2d')!;

          canvas.height = viewport.height;
          canvas.width = viewport.width;

          const renderContext = {
            canvasContext: context,
            viewport: viewport,
          };

          await page.render(renderContext).promise;
        } catch (error) {
          console.error('Error rendering page:', error);
        }
      };

      renderPage();
    }
  }, [source, pdfDocument, pageNumber, zoom]);

  if (source) {
    if (source.format === 'image') {
      return (
        <div className={`pdf-book-page ${className}`}>
          <img
            src={pageContent || ''}
            alt={`Page ${pageNumber}`}
            style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
          />
        </div>
      );
    } else if (source.format === 'html' || source.format === 'svg') {
      return (
        <div
          className={`pdf-book-page ${className}`}
          dangerouslySetInnerHTML={{ __html: pageContent || '' }}
          style={{ transform: `scale(${zoom})`, transformOrigin: 'top left' }}
        />
      );
    }
  }

  return (
    <div className={`pdf-book-page ${className}`}>
      <canvas ref={canvasRef} />
    </div>
  );
};
