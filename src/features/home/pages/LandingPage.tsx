import React from 'react';
import {
  ArrowRightOutlined,
  HeartFilled,
  VideoCameraFilled,
} from '@ant-design/icons';
import { Button, Space, Typography } from 'antd';
import { useNavigate } from 'react-router-dom';

export const LandingPage: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at 20% 20%, rgba(255, 0, 128, 0.18), transparent 40%), radial-gradient(circle at 80% 80%, rgba(0, 210, 255, 0.15), transparent 42%), #0A0118',
        padding: 24,
      }}
    >
      <div
        className="lv-glass-card"
        style={{ maxWidth: 680, width: '100%', padding: '44px 36px', textAlign: 'center' }}
      >
        <div
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            marginBottom: 20,
          }}
        >
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: 13,
              background: 'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              boxShadow: '0 0 24px rgba(255, 0, 128, 0.55)',
            }}
          >
            <VideoCameraFilled style={{ color: '#fff', fontSize: 19 }} />
            <HeartFilled
              style={{
                color: '#FFB800',
                fontSize: 11,
                position: 'absolute',
                top: 6,
                right: 6,
              }}
            />
          </div>
          <span
            style={{
              fontWeight: 800,
              fontStyle: 'italic',
              fontSize: 28,
              background: 'linear-gradient(90deg, #FFFFFF 20%, #F5B7FF 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            LoveVibe
          </span>
        </div>

        <Typography.Title level={2} style={{ color: '#F8F7FF', marginTop: 0 }}>
          Live Chat, 1:1 Video Calling & Agency Network
        </Typography.Title>
        <Typography.Paragraph
          style={{ color: '#9F93C2', fontSize: 15, marginBottom: 28 }}
        >
          Manage your talent roster, invite hosts with instant QR codes, and
          track real-time commission splits (20% agency share) in one portal.
        </Typography.Paragraph>

        <Space size="middle" wrap>
          <Button
            type="primary"
            size="large"
            className="lv-btn-gradient"
            icon={<ArrowRightOutlined />}
            onClick={() => navigate('/agency')}
            style={{ fontWeight: 600, paddingInline: 24 }}
          >
            Open Agency Portal
          </Button>
          <Button
            size="large"
            className="lv-btn-cyan"
            onClick={() => navigate('/terms')}
            style={{ fontWeight: 600 }}
          >
            Terms & Privacy
          </Button>
        </Space>
      </div>
    </div>
  );
};
