import { useState, useEffect } from 'react';
import { DisplayMode, ResponsiveConfig } from '../types';

export const useResponsive = (config?: ResponsiveConfig): DisplayMode => {
  const [displayMode, setDisplayMode] = useState<DisplayMode>('single');

  useEffect(() => {
    const handleResize = () => {
      const width = window.innerWidth;

      if (config?.mobile && width <= (config.mobile.maxWidth || 768)) {
        setDisplayMode(config.mobile.displayMode || 'single');
      } else if (
        config?.tablet &&
        width >= (config.tablet.minWidth || 769) &&
        width <= (config.tablet.maxWidth || 1024)
      ) {
        setDisplayMode(config.tablet.displayMode || 'single');
      } else if (config?.desktop && width >= (config.desktop.minWidth || 1025)) {
        setDisplayMode(config.desktop.displayMode || 'double');
      } else {
        // Default behavior
        setDisplayMode(width > 768 ? 'double' : 'single');
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [config]);

  return displayMode;
};
