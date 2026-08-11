import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { challanService } from '../services/challanService';
import { ChallanStatus } from '../types';
import { Badge } from '../components/Badge';
import { Pagination } from '../components/Pagination';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, CheckCircle2, XCircle } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';

export const Challans: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['challans', page, search, statusFilter],
    queryFn: () =>
      challanService.getChallans({
        page,
        limit: 8,
        search: search || undefined,
        status: (statusFilter as ChallanStatus) || undefined,
      }),
  });

  const handleConfirm = async (id: string, challanNum: string) => {
    if (window.confirm(`Confirm Sales Challan '${challanNum}'? This will automatically deduct warehouse stock.`)) {
      try {
        await challanService.confirmChallan(id);
        showToast(`Sales Challan '${challanNum}' confirmed and inventory deducted!`);
        refetch();
      } catch (err: any) {
        const msg = err.response?.data?.message || 'Confirmation failed.';
        showToast(msg, 'error');
      }
    }
  };

  const handleCancel = async (id: string, challanNum: string) => {
    if (window.confirm(`Cancel Sales Challan '${challanNum}'?`)) {
      try {
        await challanService.cancelChallan(id);
        showToast(`Sales Challan '${challanNum}' cancelled.`);
        refetch();
      } catch (err: any) {
        showToast(err.response?.data?.message || 'Cancellation failed.', 'error');
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem' }}>Sales Challan Operations</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Process delivery challans, snapshot product pricing, and execute atomic stock deductions.
          </p>
        </div>
        {(user?.role === 'ADMIN' || user?.role === 'SALES') && (
          <button className="btn btn-primary" onClick={() => navigate('/challans/create')}>
            <Plus size={18} />
            <span>Create New Challan</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="card" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.2rem' }}
            placeholder="Search by challan number (CH-...), customer name, business..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <select
          className="form-select"
          style={{ width: '170px' }}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Statuses</option>
          <option value="DRAFT">DRAFT</option>
          <option value="CONFIRMED">CONFIRMED</option>
          <option value="CANCELLED">CANCELLED</option>
        </select>
      </div>

      {/* Challan Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Challan Number</th>
              <th>Customer Account</th>
              <th>Total Line Items</th>
              <th>Issue Date</th>
              <th>Status</th>
              <th>Created By</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>
                  Loading sales challan ledger...
                </td>
              </tr>
            ) : !data || data.data.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No sales challans found.
                </td>
              </tr>
            ) : (
              data.data.map((ch) => (
                <tr key={ch.id}>
                  <td style={{ fontWeight: 700, fontFamily: 'monospace', fontSize: '0.9rem', color: '#818cf8' }}>
                    {ch.challanNumber}
                  </td>
                  <td>
                    <div style={{ fontWeight: 600 }}>{ch.customer?.customerName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{ch.customer?.businessName}</div>
                  </td>
                  <td style={{ fontWeight: 600 }}>{ch.totalQuantity} items</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                    {new Date(ch.createdAt).toLocaleDateString()}
                  </td>
                  <td>
                    <Badge status={ch.status} />
                  </td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{ch.creator?.name}</td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                      <button
                        className="btn btn-outline btn-sm"
                        title="View Challan Invoice"
                        onClick={() => navigate(`/challans/${ch.id}`)}
                      >
                        <Eye size={14} />
                      </button>

                      {ch.status === 'DRAFT' && (
                        <>
                          <button
                            className="btn btn-success btn-sm"
                            title="Confirm Challan & Deduct Stock"
                            onClick={() => handleConfirm(ch.id, ch.challanNumber)}
                          >
                            <CheckCircle2 size={14} />
                            <span>Confirm</span>
                          </button>
                          <button
                            className="btn btn-outline btn-sm"
                            style={{ color: '#f87171' }}
                            title="Cancel Challan"
                            onClick={() => handleCancel(ch.id, ch.challanNumber)}
                          >
                            <XCircle size={14} />
                          </button>
                        </>
                      )}

                      {ch.status === 'CONFIRMED' && (user?.role === 'ADMIN' || user?.role === 'ACCOUNTS') && (
                        <button
                          className="btn btn-outline btn-sm"
                          style={{ color: '#f87171' }}
                          title="Cancel Confirmed Challan & Restore Stock"
                          onClick={() => handleCancel(ch.id, ch.challanNumber)}
                        >
                          <XCircle size={14} />
                          <span>Cancel</span>
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination meta={data?.meta} onPageChange={setPage} />
    </div>
  );
};
