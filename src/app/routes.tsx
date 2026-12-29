import React from 'react';
import { Typography } from 'antd';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { AgencyLayout } from './layouts/AgencyLayout';
import { LandingPage } from '@/features/home/pages/LandingPage';
import { AgencyDashboardPage } from '@/features/agency/pages/AgencyDashboardPage';

const PageStub: React.FC<{ title: string }> = ({ title }) => (
  <div className="lv-glass-card" style={{ padding: 24 }}>
    <Typography.Title level={3} style={{ marginTop: 0, color: '#F8F7FF' }}>
      {title}
    </Typography.Title>
    <Typography.Text style={{ color: '#9F93C2' }}>
      Scoped by agency_id — ready for LoveVibe API integration.
    </Typography.Text>
  </div>
);

const router = createBrowserRouter([
  { path: '/', element: <LandingPage /> },
  { path: '/terms', element: <PageStub title="Terms & Privacy Policy" /> },
  {
    path: '/agency',
    element: <AgencyLayout />,
    children: [
      { index: true, element: <AgencyDashboardPage /> },
      { path: 'hosts', element: <PageStub title="My Mapped Hosts" /> },
      {
        path: 'applications',
        element: <PageStub title="Host Applications Review" />,
      },
      { path: 'invites', element: <PageStub title="Host Invites (Link / QR)" /> },
      { path: 'statements', element: <PageStub title="Commission Statements" /> },
      { path: 'withdrawals', element: <PageStub title="Agency Withdrawals" /> },
      { path: 'notifications', element: <PageStub title="Notifications" /> },
      { path: 'profile', element: <PageStub title="Agency Profile" /> },
    ],
  },
]);

export const AppRoutes: React.FC = () => <RouterProvider router={router} />;
