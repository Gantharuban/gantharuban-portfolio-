import { createContext, useContext } from 'react';

export const RouterContext = createContext({
  path: '/',
  isTransitioning: false,
  transitionStage: 'idle', // 'idle' | 'exit' | 'enter'
  transitionTarget: '',
  navigate: () => {},
  goBack: () => {},
});

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}
