import React from 'react';
import {
  BellOutlined,
  DashboardOutlined,
  DollarOutlined,
  DownOutlined,
  FileTextOutlined,
  HeartFilled,
  HomeOutlined,
  LinkOutlined,
  LogoutOutlined,
  SafetyCertificateOutlined,
  SearchOutlined,
  TeamOutlined,
  UserOutlined,
  VideoCameraFilled,
} from '@ant-design/icons';
import {
  Avatar,
  Badge,
  Dropdown,
  Input,
  Layout,
  Space,
  Typography,
} from 'antd';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';

const { Header, Sider, Content } = Layout;

interface NavItem {
  key: string;
  label: string;
  icon: React.ReactNode;
  badge?: number;
  badgeColor?: string;
}

const navGroups: Array<{ title: string; items: NavItem[] }> = [
  {
    title: 'Overview',
    items: [{ key: '/agency', label: 'Dashboard', icon: <DashboardOutlined /> }],
  },
  {
    title: 'Host Management',
    items: [
      {
        key: '/agency/hosts',
        label: 'My Hosts',
        icon: <TeamOutlined />,
        badge: 24,
        badgeColor: 'rgba(0, 230, 118, 0.16)',
      },
      {
        key: '/agency/applications',
        label: 'Applications',
        icon: <SafetyCertificateOutlined />,
        badge: 4,
        badgeColor: 'rgba(255, 184, 0, 0.18)',
      },
      { key: '/agency/invites', label: 'Host Invites (QR)', icon: <LinkOutlined /> },
    ],
  },
  {
    title: 'Earnings & Payouts',
    items: [
      {
        key: '/agency/statements',
        label: 'Commission Statements',
        icon: <FileTextOutlined />,
      },
      { key: '/agency/withdrawals', label: 'Withdrawals', icon: <DollarOutlined /> },
    ],
  },
  {
    title: 'Account',
    items: [
      {
        key: '/agency/notifications',
        label: 'Notifications',
        icon: <BellOutlined />,
      },
      { key: '/agency/profile', label: 'Agency Profile', icon: <UserOutlined /> },
    ],
  },
];

export const AgencyLayout: React.FC = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const profileMenu = {
    items: [
      {
        key: 'home',
        icon: <HomeOutlined />,
        label: 'Public Website',
        onClick: () => navigate('/'),
      },
      {
        key: 'profile',
        icon: <UserOutlined />,
        label: 'Agency Profile',
        onClick: () => navigate('/agency/profile'),
      },
      { type: 'divider' as const },
      {
        key: 'logout',
        icon: <LogoutOutlined />,
        label: 'Sign Out',
        danger: true,
        onClick: () => navigate('/'),
      },
    ],
  };

  return (
    <Layout style={{ minHeight: '100vh', background: '#0A0118' }}>
      <Sider
        width={240}
        style={{
          background: '#0D0420',
          borderRight: '1px solid rgba(139, 92, 246, 0.22)',
          position: 'fixed',
          left: 0,
          top: 0,
          bottom: 0,
          zIndex: 20,
          overflowY: 'auto',
        }}
      >
        <div
          onClick={() => navigate('/agency')}
          style={{
            padding: '18px 16px 14px',
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            borderBottom: '1px solid rgba(139, 92, 246, 0.14)',
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              width: 36,
              height: 36,
              borderRadius: 11,
              background: 'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 18px rgba(255, 0, 128, 0.55)',
            }}
          >
            <VideoCameraFilled style={{ color: '#fff', fontSize: 16 }} />
            <HeartFilled
              style={{
                color: '#FFB800',
                fontSize: 10,
                position: 'absolute',
                top: 5,
                right: 5,
              }}
            />
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span
              style={{
                fontWeight: 800,
                fontStyle: 'italic',
                fontSize: 18,
                letterSpacing: '-0.02em',
                background: 'linear-gradient(90deg, #FFFFFF 20%, #F5B7FF 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              LoveVibe
            </span>
            <span
              style={{
                fontSize: 9,
                fontWeight: 700,
                letterSpacing: '0.08em',
                padding: '2px 6px',
                borderRadius: 6,
                background: 'rgba(0, 210, 255, 0.16)',
                border: '1px solid rgba(0, 210, 255, 0.45)',
                color: '#00D2FF',
              }}
            >
              AGENCY
            </span>
          </div>
        </div>

        <div style={{ padding: '12px 10px 24px' }}>
          {navGroups.map((group) => (
            <div key={group.title} style={{ marginBottom: 16 }}>
              <div
                style={{
                  fontSize: 10,
                  fontWeight: 700,
                  textTransform: 'uppercase',
                  letterSpacing: '0.09em',
                  color: '#6E6096',
                  padding: '0 10px 6px',
                }}
              >
                {group.title}
              </div>
              {group.items.map((item) => {
                const isActive = location.pathname === item.key;
                return (
                  <div
                    key={item.key}
                    className={`lv-nav-item ${isActive ? 'active' : ''}`}
                    onClick={() => navigate(item.key)}
                  >
                    <Space size={9}>
                      <span style={{ fontSize: 14 }}>{item.icon}</span>
                      <span>{item.label}</span>
                    </Space>
                    {item.badge !== undefined && (
                      <span
                        className="tabular-nums"
                        style={{
                          fontSize: 11,
                          fontWeight: 700,
                          padding: '1px 7px',
                          borderRadius: 999,
                          background: isActive
                            ? 'rgba(255, 255, 255, 0.22)'
                            : item.badgeColor,
                          color: isActive
                            ? '#FFFFFF'
                            : item.key === '/agency/hosts'
                              ? '#00E676'
                              : '#FFB800',
                        }}
                      >
                        {item.badge}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </Sider>

      <Layout style={{ marginLeft: 240, background: '#0A0118' }}>
        <Header
          style={{
            height: 64,
            padding: '0 24px',
            background: 'rgba(13, 4, 32, 0.85)',
            backdropFilter: 'blur(12px)',
            borderBottom: '1px solid rgba(139, 92, 246, 0.2)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            position: 'sticky',
            top: 0,
            zIndex: 15,
          }}
        >
          <Input
            prefix={<SearchOutlined style={{ color: '#8B7CB3' }} />}
            placeholder="Search mapped hosts, invite codes..."
            allowClear
            style={{
              width: 320,
              background: '#13082A',
              border: '1px solid rgba(139, 92, 246, 0.28)',
              borderRadius: 10,
              color: '#F8F7FF',
            }}
          />

          <Space size={18}>
            <div
              className="tabular-nums"
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                padding: '6px 14px',
                borderRadius: 999,
                background: 'rgba(0, 230, 118, 0.1)',
                border: '1px solid rgba(0, 230, 118, 0.35)',
                color: '#00E676',
                fontSize: 12,
                fontWeight: 600,
                lineHeight: 1.2,
              }}
            >
              <span className="lv-pulse-dot" />
              <span>18 Hosts Online • 6 Active Calls</span>
            </div>

            <Badge
              count={2}
              color="#FF0080"
              style={{ boxShadow: '0 0 8px rgba(255, 0, 128, 0.7)' }}
            >
              <div
                onClick={() => navigate('/agency/notifications')}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: 10,
                  background: '#13082A',
                  border: '1px solid rgba(139, 92, 246, 0.28)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                }}
              >
                <BellOutlined style={{ fontSize: 16, color: '#D7CEF2' }} />
              </div>
            </Badge>

            <Dropdown menu={profileMenu} trigger={['click']}>
              <Space
                style={{
                  cursor: 'pointer',
                  padding: '4px 10px 4px 6px',
                  borderRadius: 10,
                  background: '#13082A',
                  border: '1px solid rgba(139, 92, 246, 0.25)',
                }}
              >
                <Avatar
                  size={28}
                  style={{
                    background:
                      'linear-gradient(135deg, #00D2FF 0%, #8B5CF6 100%)',
                    fontWeight: 700,
                  }}
                >
                  LV
                </Avatar>
                <div style={{ lineHeight: 1.15 }}>
                  <Typography.Text
                    style={{
                      display: 'block',
                      fontSize: 12,
                      fontWeight: 600,
                      color: '#F8F7FF',
                    }}
                  >
                    Starlight Talent
                  </Typography.Text>
                  <Typography.Text style={{ fontSize: 10, color: '#9F93C2' }}>
                    LV-MUM-04
                  </Typography.Text>
                </div>
                <DownOutlined style={{ fontSize: 10, color: '#9F93C2' }} />
              </Space>
            </Dropdown>
          </Space>
        </Header>

        <Content
          style={{
            padding: '20px 24px 28px',
            minHeight: 'calc(100vh - 64px)',
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};
