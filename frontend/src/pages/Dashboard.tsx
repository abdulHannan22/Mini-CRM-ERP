import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { dashboardService } from '../services/dashboardService';
import { StatCard } from '../components/StatCard';
import { Badge } from '../components/Badge';
import {
  Users,
  UserCheck,
  Package,
  AlertTriangle,
  FileClock,
  FileCheck,
  ArrowUpRight,
  ArrowDownLeft,
  Calendar,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();

  const { data: summary, isLoading, error } = useQuery({
    queryKey: ['dashboardSummary'],
    queryFn: dashboardService.getSummary,
    refetchInterval: 15000,
  });

  if (isLoading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading Dashboard metrics...</div>;
  }

  if (error || !summary) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--danger)' }}>Failed to load dashboard metrics.</div>;
  }

  const { metrics, lowStockProducts, recentMovements, upcomingFollowUps } = summary;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem' }}>Operations Dashboard</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Real-time overview of CRM follow-ups, warehouse stock levels, and sales challans.
          </p>
        </div>
        <button className="btn btn-primary" onClick={() => navigate('/challans/create')}>
          + Create Sales Challan
        </button>
      </div>

      {/* KPI Stat Cards Grid */}
      <div className="grid-4">
        <StatCard
          title="Total Customers"
          value={metrics.totalCustomers}
          subtitle={`${metrics.activeCustomers} Active Accounts`}
          icon={Users}
          color="primary"
        />
        <StatCard
          title="Total Products"
          value={metrics.totalProducts}
          subtitle={`${metrics.lowStockProductsCount} Below Minimum Stock`}
          icon={Package}
          color={metrics.lowStockProductsCount > 0 ? 'warning' : 'success'}
        />
        <StatCard
          title="Draft Challans"
          value={metrics.draftChallans}
          subtitle="Pending Confirmation"
          icon={FileClock}
          color="info"
        />
        <StatCard
          title="Confirmed Challans"
          value={metrics.confirmedChallans}
          subtitle="Inventory Deducted"
          icon={FileCheck}
          color="success"
        />
      </div>

      {/* Low Stock Warning Alert if any */}
      {lowStockProducts.length > 0 && (
        <div
          className="card"
          style={{
            borderColor: 'var(--warning)',
            background: 'rgba(245, 158, 11, 0.08)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
            <AlertTriangle size={24} color="#fbbf24" />
            <div>
              <div style={{ fontWeight: 600, color: '#fbbf24', fontSize: '0.95rem' }}>
                Low Stock Alert Triggered ({lowStockProducts.length} Items)
              </div>
              <div style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                Products have dropped below minimum stock alert thresholds. Immediate purchase orders recommended.
              </div>
            </div>
          </div>
          <button className="btn btn-outline btn-sm" onClick={() => navigate('/products')}>
            View Low Stock Items
          </button>
        </div>
      )}

      {/* Main Grid: Recent Movements & Upcoming Follow-ups */}
      <div className="grid-2">
        {/* Recent Stock Movements Timeline */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Recent Stock Movements</h3>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/inventory')}>
              Audit Log
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {recentMovements.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No stock movements recorded yet.</div>
            ) : (
              recentMovements.map((move) => (
                <div
                  key={move.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-main)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        padding: '0.4rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: move.movementType === 'IN' ? 'var(--success-light)' : 'var(--danger-light)',
                        color: move.movementType === 'IN' ? '#34d399' : '#f87171',
                      }}
                    >
                      {move.movementType === 'IN' ? <ArrowDownLeft size={16} /> : <ArrowUpRight size={16} />}
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{move.product?.productName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {move.reason} • By {move.creator?.name}
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <span
                      style={{
                        fontWeight: 700,
                        fontSize: '0.9rem',
                        color: move.movementType === 'IN' ? '#34d399' : '#f87171',
                      }}
                    >
                      {move.movementType === 'IN' ? `+${move.quantity}` : `-${move.quantity}`}
                    </span>
                    <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {new Date(move.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Upcoming CRM Follow-ups */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Upcoming CRM Follow-ups</h3>
            <button className="btn btn-outline btn-sm" onClick={() => navigate('/customers')}>
              All Customers
            </button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {upcomingFollowUps.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No pending follow-ups scheduled.</div>
            ) : (
              upcomingFollowUps.map((cust) => (
                <div
                  key={cust.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0.85rem',
                    backgroundColor: 'var(--bg-main)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/customers/${cust.id}`)}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div
                      style={{
                        padding: '0.4rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: 'var(--info-light)',
                        color: '#60a5fa',
                      }}
                    >
                      <Calendar size={16} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 600, fontSize: '0.875rem' }}>{cust.customerName}</div>
                      <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                        {cust.businessName} ({cust.mobile})
                      </div>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <Badge status={cust.status} />
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                      {cust.followUpDate ? new Date(cust.followUpDate).toLocaleDateString() : 'N/A'}
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
