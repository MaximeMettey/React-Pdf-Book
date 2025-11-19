import { useState, useCallback } from 'react';
import { ZoomConfig } from '../types';

export const useZoom = (config?: ZoomConfig) => {
  const minZoom = config?.min || 0.5;
  const maxZoom = config?.max || 3;
  const step = config?.step || 0.1;
  const defaultZoom = config?.default || 1;

  const [zoom, setZoom] = useState(defaultZoom);

  const zoomIn = useCallback(() => {
    setZoom((prev) => Math.min(prev + step, maxZoom));
  }, [step, maxZoom]);

  const zoomOut = useCallback(() => {
    setZoom((prev) => Math.max(prev - step, minZoom));
  }, [step, minZoom]);

  const resetZoom = useCallback(() => {
    setZoom(defaultZoom);
  }, [defaultZoom]);

  const setCustomZoom = useCallback(
    (value: number) => {
      setZoom(Math.min(Math.max(value, minZoom), maxZoom));
    },
    [minZoom, maxZoom]
  );

  return {
    zoom,
    zoomIn,
    zoomOut,
    resetZoom,
    setZoom: setCustomZoom,
  };
};
