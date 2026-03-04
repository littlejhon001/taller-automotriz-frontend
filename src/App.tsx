import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from 'react-hot-toast';
import { AppRouter } from './routes';
import './App.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5, // 5 minutos
      retry: 1,
    },
  },
});

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppRouter />
      <Toaster
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            fontFamily: "'Inter', sans-serif",
            fontSize: '0.875rem',
            borderRadius: '8px',
            boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
          },
          success: {
            iconTheme: { primary: '#F97316', secondary: '#fff' },
            style: { borderLeft: '4px solid #F97316' },
          },
          error: {
            iconTheme: { primary: '#EF4444', secondary: '#fff' },
            style: { borderLeft: '4px solid #EF4444' },
          },
          loading: {
            iconTheme: { primary: '#111827', secondary: '#f3f4f6' },
            style: { borderLeft: '4px solid #111827' },
          },
        }}
      />
    </QueryClientProvider>
  );
}
