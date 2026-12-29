import React, { useState } from 'react';
import {
  CheckOutlined,
  CopyOutlined,
  LinkOutlined,
} from '@ant-design/icons';
import {
  Avatar,
  Button,
  Col,
  Row,
  Space,
  Table,
  Tag,
  Typography,
  message,
} from 'antd';
import { useNavigate } from 'react-router-dom';

interface AgencyHostRow {
  id: string;
  name: string;
  initials: string;
  status: 'Online' | 'In Call' | 'Offline';
  todayCalls: number;
  earnings: string;
}

const mappedHosts: AgencyHostRow[] = [
  {
    id: 'H-901',
    name: 'Ananya Sharma',
    initials: 'AS',
    status: 'Online',
    todayCalls: 14,
    earnings: '₹12,400',
  },
  {
    id: 'H-902',
    name: 'Riya Verma',
    initials: 'RV',
    status: 'In Call',
    todayCalls: 19,
    earnings: '₹16,850',
  },
  {
    id: 'H-903',
    name: 'Kavya Kapoor',
    initials: 'KK',
    status: 'Online',
    todayCalls: 11,
    earnings: '₹9,200',
  },
  {
    id: 'H-904',
    name: 'Zoya Khan',
    initials: 'ZK',
    status: 'Offline',
    todayCalls: 8,
    earnings: '₹7,450',
  },
];

export const AgencyDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const [msgApi, contextHolder] = message.useMessage();
  const [pendingApps, setPendingApps] = useState([
    {
      id: 'APP-21',
      name: 'Naina Joshi',
      phone: '+91 98210 •••• 31',
      city: 'Mumbai',
    },
    {
      id: 'APP-22',
      name: 'Diya Malhotra',
      phone: '+91 98111 •••• 64',
      city: 'Delhi NCR',
    },
  ]);

  const copyInviteCode = () => {
    void navigator.clipboard?.writeText('LV-MUM-04');
    msgApi.success('Invite code LV-MUM-04 copied!');
  };

  return (
    <div>
      {contextHolder}

      {/* Top KPI Row */}
      <Row gutter={[14, 14]}>
        <Col xs={24} sm={12} lg={6}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Mapped Hosts
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF' }}
            >
              24
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: '#00E676' }}>
              18 online • 6 in 1:1 calls
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Pending Applications
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF' }}
            >
              {pendingApps.length}
            </div>
            <Tag
              style={{
                marginTop: 8,
                background: 'rgba(255, 184, 0, 0.14)',
                borderColor: 'rgba(255, 184, 0, 0.4)',
                color: '#FFB800',
                borderRadius: 999,
              }}
            >
              Awaiting Agency Review
            </Tag>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Agency Commission (20%)
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 24, fontWeight: 700, color: '#FFB800' }}
            >
              ₹1,18,400
            </div>
            <div style={{ marginTop: 8, fontSize: 11, color: '#00D2FF' }}>
              +12.4% vs last week
            </div>
          </div>
        </Col>

        <Col xs={24} sm={12} lg={6}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div style={{ fontSize: 12, color: '#9F93C2', marginBottom: 6 }}>
              Withdrawable Balance
            </div>
            <div
              className="tabular-nums"
              style={{ fontSize: 24, fontWeight: 700, color: '#FFFFFF' }}
            >
              ₹46,200
            </div>
            <Button
              size="small"
              className="lv-btn-gradient"
              onClick={() => navigate('/agency/withdrawals')}
              style={{ marginTop: 8, fontSize: 11, fontWeight: 600 }}
            >
              Request Payout
            </Button>
          </div>
        </Col>
      </Row>

      {/* Invite Banner */}
      <div
        className="lv-glass-card"
        style={{
          marginTop: 16,
          padding: '14px 18px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <Space size={12}>
          <LinkOutlined style={{ color: '#00D2FF', fontSize: 18 }} />
          <div>
            <div style={{ fontWeight: 600, color: '#F8F7FF' }}>
              Agency Invite Code:{' '}
              <span style={{ color: '#00D2FF' }}>LV-MUM-04</span>
            </div>
            <div style={{ fontSize: 12, color: '#9F93C2' }}>
              Share this code or QR link with new hosts to auto-map them to your
              agency.
            </div>
          </div>
        </Space>
        <Space>
          <Button
            icon={<CopyOutlined />}
            className="lv-btn-cyan"
            onClick={copyInviteCode}
          >
            Copy Code
          </Button>
          <Button
            type="primary"
            className="lv-btn-gradient"
            onClick={() => navigate('/agency/invites')}
          >
            Generate QR Invite
          </Button>
        </Space>
      </div>

      {/* Bottom Operational Row */}
      <Row gutter={[16, 16]} style={{ marginTop: 16 }}>
        <Col xs={24} lg={14}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 12,
              }}
            >
              <Typography.Title level={5} style={{ margin: 0, color: '#F8F7FF' }}>
                Top Performing Mapped Hosts
              </Typography.Title>
              <Button
                type="link"
                size="small"
                onClick={() => navigate('/agency/hosts')}
                style={{ color: '#00D2FF', padding: 0 }}
              >
                View All
              </Button>
            </div>
            <Table<AgencyHostRow>
              className="lv-table"
              rowKey="id"
              dataSource={mappedHosts}
              pagination={false}
              size="small"
              columns={[
                {
                  title: 'Host',
                  render: (_, r) => (
                    <Space size={10}>
                      <Avatar
                        size={28}
                        style={{
                          background:
                            'linear-gradient(135deg, #FF0080 0%, #8B5CF6 100%)',
                          fontSize: 11,
                        }}
                      >
                        {r.initials}
                      </Avatar>
                      <span style={{ fontWeight: 600 }}>{r.name}</span>
                    </Space>
                  ),
                },
                {
                  title: 'Status',
                  dataIndex: 'status',
                  render: (s: AgencyHostRow['status']) => (
                    <Tag
                      style={{
                        borderRadius: 999,
                        background:
                          s === 'Online'
                            ? 'rgba(0, 230, 118, 0.14)'
                            : s === 'In Call'
                              ? 'rgba(255, 0, 128, 0.16)'
                              : 'rgba(159, 147, 194, 0.14)',
                        borderColor:
                          s === 'Online'
                            ? '#00E676'
                            : s === 'In Call'
                              ? '#FF0080'
                              : '#6E6096',
                        color:
                          s === 'Online'
                            ? '#00E676'
                            : s === 'In Call'
                              ? '#FF5CB8'
                              : '#9F93C2',
                      }}
                    >
                      {s}
                    </Tag>
                  ),
                },
                {
                  title: 'Calls Today',
                  dataIndex: 'todayCalls',
                  render: (v: number) => <span className="tabular-nums">{v}</span>,
                },
                {
                  title: 'Earnings',
                  dataIndex: 'earnings',
                  align: 'right',
                  render: (v: string) => (
                    <span
                      className="tabular-nums"
                      style={{ fontWeight: 700, color: '#FFB800' }}
                    >
                      {v}
                    </span>
                  ),
                },
              ]}
            />
          </div>
        </Col>

        <Col xs={24} lg={10}>
          <div className="lv-glass-card" style={{ padding: '16px 18px' }}>
            <Typography.Title
              level={5}
              style={{ margin: '0 0 12px', color: '#F8F7FF' }}
            >
              Host Applications (Agency Review)
            </Typography.Title>
            <Table
              className="lv-table"
              rowKey="id"
              dataSource={pendingApps}
              pagination={false}
              size="small"
              columns={[
                {
                  title: 'Applicant',
                  render: (_, r) => (
                    <div>
                      <div style={{ fontWeight: 600 }}>{r.name}</div>
                      <div style={{ fontSize: 11, color: '#9F93C2' }}>
                        {r.phone} • {r.city}
                      </div>
                    </div>
                  ),
                },
                {
                  title: 'Action',
                  align: 'right',
                  render: (_, r) => (
                    <Button
                      size="small"
                      shape="round"
                      icon={<CheckOutlined />}
                      onClick={() => {
                        setPendingApps((prev) =>
                          prev.filter((item) => item.id !== r.id),
                        );
                        msgApi.success(
                          `${r.name} forwarded to Super Admin final approval`,
                        );
                      }}
                      style={{
                        background: 'rgba(0, 230, 118, 0.14)',
                        borderColor: '#00E676',
                        color: '#00E676',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      Approve
                    </Button>
                  ),
                },
              ]}
            />
          </div>
        </Col>
      </Row>
    </div>
  );
};
