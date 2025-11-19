import React, { useState } from 'react';
import { PdfBook, PageSource, SearchResult } from '../src';

const App: React.FC = () => {
  const [searchResults, setSearchResults] = useState<SearchResult[]>([]);

  // Exemple 1: Utilisation avec un fichier PDF complet
  const pdfUrl = 'https://example.com/sample.pdf';

  // Exemple 2: Utilisation avec des pages personnalisées
  const customPages: PageSource[] = [
    {
      format: 'html',
      pageNumber: 1,
      content: '<div style="padding: 40px;"><h1>Page 1</h1><p>Contenu HTML personnalisé</p></div>',
    },
    {
      format: 'image',
      pageNumber: 2,
      content: 'https://example.com/page2.jpg',
    },
    {
      format: 'svg',
      pageNumber: 3,
      content: '<svg width="400" height="600"><rect width="400" height="600" fill="#f0f0f0"/><text x="200" y="300" text-anchor="middle">Page 3 SVG</text></svg>',
    },
  ];

  return (
    <div style={{ padding: '20px' }}>
      <h1>React PDF Book - Exemples</h1>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exemple 1: PDF avec toutes les fonctionnalités</h2>
        <PdfBook
          pdfUrl={pdfUrl}
          enablePageTurn={true}
          animationDuration={600}
          enableSearch={true}
          showControls={true}
          showPageNumbers={true}
          height="700px"
          zoomConfig={{
            min: 0.5,
            max: 3,
            step: 0.1,
            default: 1,
          }}
          responsiveConfig={{
            mobile: {
              displayMode: 'single',
              maxWidth: 768,
            },
            desktop: {
              displayMode: 'double',
              minWidth: 769,
            },
          }}
          onPageChange={(page) => console.log('Page actuelle:', page)}
          onZoomChange={(zoom) => console.log('Zoom:', zoom)}
          onSearchResult={(results) => {
            console.log('Résultats de recherche:', results);
            setSearchResults(results);
          }}
        />
        {searchResults.length > 0 && (
          <div style={{ marginTop: '20px' }}>
            <h3>Résultats de recherche:</h3>
            <ul>
              {searchResults.map((result, idx) => (
                <li key={idx}>
                  Page {result.pageNumber}: {result.text}
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exemple 2: Pages personnalisées (HTML, Images, SVG)</h2>
        <PdfBook
          pages={customPages}
          enablePageTurn={true}
          animationDuration={800}
          showControls={true}
          height="600px"
          displayMode="single"
        />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exemple 3: Mode simple sans animation</h2>
        <PdfBook
          pdfUrl={pdfUrl}
          enablePageTurn={false}
          showControls={true}
          displayMode="single"
          height="500px"
        />
      </section>

      <section style={{ marginBottom: '40px' }}>
        <h2>Exemple 4: Configuration responsive personnalisée</h2>
        <PdfBook
          pdfUrl={pdfUrl}
          responsiveConfig={{
            mobile: {
              displayMode: 'single',
              maxWidth: 640,
            },
            tablet: {
              displayMode: 'single',
              minWidth: 641,
              maxWidth: 1024,
            },
            desktop: {
              displayMode: 'double',
              minWidth: 1025,
            },
          }}
          height="600px"
        />
      </section>
    </div>
  );
};

export default App;
