'use client';

import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { usePathname } from 'next/navigation';

type RouteLoaderContextValue = {
  startLoading: () => void;
};

const RouteLoaderContext = createContext<RouteLoaderContextValue | null>(null);

export const useRouteLoader = () => {
  const context = useContext(RouteLoaderContext);
  if (!context) {
    throw new Error('useRouteLoader must be used within RouteLoaderProvider');
  }
  return context;
};

const RouteLoaderProvider = ({ children }: { children: React.ReactNode }) => {
  const [isLoading, setIsLoading] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsLoading(false);
  }, [pathname]);

  const value = useMemo(
    () => ({
      startLoading: () => setIsLoading(true),
    }),
    [],
  );

  return (
    <RouteLoaderContext.Provider value={value}>
      {children}
      {isLoading ? (
        <div className="route-loader" aria-live="polite" aria-busy="true">
          <div className="route-loader__spinner" />
        </div>
      ) : null}
    </RouteLoaderContext.Provider>
  );
};

export default RouteLoaderProvider;
