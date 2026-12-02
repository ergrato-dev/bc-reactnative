import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { RootNavigator } from './src/navigation/RootNavigator';
//@@m7:v2
import { useFavoritos } from './src/stores/favoritosStore';
//@@m7:fin

// El dev anterior apagó los reintentos "porque molestaban en desarrollo".
const queryClient = new QueryClient({
  defaultOptions: {
    queries: { staleTime: 1000 * 30, retry: false },
  },
});

export default function App(): React.JSX.Element {
//@@m7:v2
  // Arranque limpio para la demo
  React.useEffect(() => {
    useFavoritos.getState().limpiar();
  }, []);

//@@m7:fin
  return (
    <QueryClientProvider client={queryClient}>
      <RootNavigator />
    </QueryClientProvider>
  );
}
