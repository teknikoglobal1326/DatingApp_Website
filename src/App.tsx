import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ConfigProvider, theme } from 'antd';
import { AppRoutes } from './app/routes';
import './styles/lovevibe.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 30_000,
      retry: 1,
    },
  },
});

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ConfigProvider
        theme={{
          algorithm: theme.darkAlgorithm,
          token: {
            colorBgBase: '#0A0118',
            colorBgContainer: '#13082A',
            colorBgElevated: '#1A0B38',
            colorPrimary: '#FF0080',
            colorInfo: '#00D2FF',
            colorSuccess: '#00E676',
            colorWarning: '#FFB800',
            colorBorder: 'rgba(139, 92, 246, 0.25)',
            colorText: '#F8F7FF',
            colorTextSecondary: '#9F93C2',
            borderRadius: 12,
            fontFamily:
              "'Plus Jakarta Sans', 'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
          },
        }}
      >
        <AppRoutes />
      </ConfigProvider>
    </QueryClientProvider>
  );
};

export default App;
