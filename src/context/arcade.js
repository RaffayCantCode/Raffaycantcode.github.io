import { createContext, useContext } from 'react';

export const ArcadeContext = createContext(null);

export const useArcade = () => {
  const ctx = useContext(ArcadeContext);
  if (!ctx) throw new Error('useArcade must be used inside <ArcadeProvider>');
  return ctx;
};
