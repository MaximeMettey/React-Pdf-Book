# React PDF Book

Une bibliothèque React puissante et flexible pour afficher des PDFs avec des animations de pages qui tournent (flipbook) et des fonctionnalités avancées.

## Fonctionnalités

- 📄 **Support multi-format** : PDF, Images (JPG, PNG), SVG, HTML
- 📖 **Animation de pages** : Effet flipbook avec animation 3D réaliste
- 🔍 **Recherche de texte** : Recherche dans tout le document PDF
- 🔎 **Zoom** : Zoom in/out avec contrôles personnalisables
- 📱 **Responsive** : Mode simple/double page adaptatif selon la résolution
- ⚙️ **Hautement configurable** : API complète avec callbacks
- 🎨 **Personnalisable** : Styles CSS personnalisables
- 🚀 **Performance** : Rendu optimisé avec React

## Installation

```bash
npm install react-pdf-book
# ou
yarn add react-pdf-book
```

## Utilisation de base

### Avec un fichier PDF

```tsx
import { PdfBook } from 'react-pdf-book';

function App() {
  return (
    <PdfBook
      pdfUrl="https://example.com/document.pdf"
      height="700px"
      enablePageTurn={true}
      showControls={true}
    />
  );
}
```

### Avec des pages personnalisées

```tsx
import { PdfBook, PageSource } from 'react-pdf-book';

const pages: PageSource[] = [
  {
    format: 'html',
    pageNumber: 1,
    content: '<div><h1>Page HTML</h1><p>Contenu personnalisé</p></div>',
  },
  {
    format: 'image',
    pageNumber: 2,
    content: 'https://example.com/page2.jpg',
  },
  {
    format: 'svg',
    pageNumber: 3,
    content: '<svg>...</svg>',
  },
];

function App() {
  return <PdfBook pages={pages} />;
}
```

## API

### Props du composant PdfBook

| Prop | Type | Default | Description |
|------|------|---------|-------------|
| `pdfUrl` | `string` | - | URL du fichier PDF à charger |
| `pages` | `PageSource[]` | - | Tableau de pages personnalisées |
| `displayMode` | `'single' \| 'double'` | `'single'` | Mode d'affichage des pages |
| `responsiveConfig` | `ResponsiveConfig` | - | Configuration responsive |
| `enablePageTurn` | `boolean` | `true` | Active l'animation de page qui tourne |
| `animationDuration` | `number` | `600` | Durée de l'animation en ms |
| `zoomConfig` | `ZoomConfig` | - | Configuration du zoom |
| `enableSearch` | `boolean` | `false` | Active la recherche de texte |
| `width` | `string \| number` | `'100%'` | Largeur du composant |
| `height` | `string \| number` | `'600px'` | Hauteur du composant |
| `className` | `string` | `''` | Classe CSS personnalisée |
| `onPageChange` | `(page: number) => void` | - | Callback lors du changement de page |
| `onZoomChange` | `(zoom: number) => void` | - | Callback lors du changement de zoom |
| `onSearchResult` | `(results: SearchResult[]) => void` | - | Callback avec les résultats de recherche |
| `showControls` | `boolean` | `true` | Affiche les contrôles de navigation |
| `showPageNumbers` | `boolean` | `true` | Affiche les numéros de page |
| `showThumbnails` | `boolean` | `false` | Affiche les vignettes |

### ResponsiveConfig

```tsx
interface ResponsiveConfig {
  mobile?: {
    displayMode?: 'single' | 'double';
    maxWidth?: number; // default: 768
  };
  tablet?: {
    displayMode?: 'single' | 'double';
    minWidth?: number; // default: 769
    maxWidth?: number; // default: 1024
  };
  desktop?: {
    displayMode?: 'single' | 'double';
    minWidth?: number; // default: 1025
  };
}
```

### ZoomConfig

```tsx
interface ZoomConfig {
  min?: number;     // default: 0.5
  max?: number;     // default: 3
  step?: number;    // default: 0.1
  default?: number; // default: 1
}
```

### PageSource

```tsx
interface PageSource {
  format: 'pdf' | 'image' | 'html' | 'svg';
  content: string | HTMLElement;
  pageNumber: number;
}
```

## Exemples avancés

### Configuration responsive complète

```tsx
<PdfBook
  pdfUrl="document.pdf"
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
/>
```

### Avec recherche et callbacks

```tsx
function App() {
  const [searchResults, setSearchResults] = useState([]);

  return (
    <PdfBook
      pdfUrl="document.pdf"
      enableSearch={true}
      onSearchResult={(results) => {
        console.log('Résultats:', results);
        setSearchResults(results);
      }}
      onPageChange={(page) => console.log('Page:', page)}
      onZoomChange={(zoom) => console.log('Zoom:', zoom)}
    />
  );
}
```

### Configuration du zoom personnalisée

```tsx
<PdfBook
  pdfUrl="document.pdf"
  zoomConfig={{
    min: 0.25,
    max: 5,
    step: 0.25,
    default: 1.5,
  }}
/>
```

### Animation personnalisée

```tsx
<PdfBook
  pdfUrl="document.pdf"
  enablePageTurn={true}
  animationDuration={1000} // Animation plus lente
/>
```

## Hooks disponibles

La bibliothèque exporte également des hooks réutilisables :

### usePageFlip

```tsx
import { usePageFlip } from 'react-pdf-book';

const { currentPage, nextPage, prevPage, goToPage } = usePageFlip(totalPages, 600);
```

### useZoom

```tsx
import { useZoom } from 'react-pdf-book';

const { zoom, zoomIn, zoomOut, resetZoom } = useZoom({
  min: 0.5,
  max: 3,
  step: 0.1,
});
```

### useResponsive

```tsx
import { useResponsive } from 'react-pdf-book';

const displayMode = useResponsive({
  mobile: { displayMode: 'single', maxWidth: 768 },
  desktop: { displayMode: 'double', minWidth: 769 },
});
```

### usePdfLoader

```tsx
import { usePdfLoader } from 'react-pdf-book';

const { pdfDocument, numPages, loading, error } = usePdfLoader('document.pdf');
```

## Personnalisation CSS

Vous pouvez personnaliser l'apparence en surchargeant les classes CSS :

```css
.pdf-book {
  /* Container principal */
}

.pdf-book-controls {
  /* Barre de contrôles */
}

.pdf-book-viewer {
  /* Zone de visualisation */
}

.pdf-book-page {
  /* Styles de page individuelle */
}

.pdf-book-btn {
  /* Boutons */
}
```

## Développement

```bash
# Installer les dépendances
npm install

# Build de la bibliothèque
npm run build

# Développement avec watch
npm run dev

# Lancer l'exemple
cd example
npm install
npm run dev
```

## Navigateurs supportés

- Chrome/Edge (dernières versions)
- Firefox (dernières versions)
- Safari (dernières versions)
- Navigateurs mobiles modernes

## Dépendances

- React 17+ ou 18+
- pdf.js (pour le rendu PDF)

## Licence

MIT

## Contributions

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## Support

Pour toute question ou problème, veuillez ouvrir une issue sur GitHub.