import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { customerService } from '../services/customerService';
import { Customer } from '../types';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { Pagination } from '../components/Pagination';
import { CustomerForm } from './CustomerForm';
import { useNavigate } from 'react-router-dom';
import { Search, Plus, Eye, Edit3, Trash2 } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';

export const Customers: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [typeFilter, setTypeFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState<Customer | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['customers', page, search, statusFilter, typeFilter],
    queryFn: () =>
      customerService.getCustomers({
        page,
        limit: 8,
        search: search || undefined,
        status: statusFilter || undefined,
        customerType: typeFilter || undefined,
      }),
  });

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete customer '${name}'?`)) {
      try {
        await customerService.deleteCustomer(id);
        showToast('Customer deleted successfully');
        refetch();
      } catch (err: any) {
        showToast(err.response?.data?.message || 'Delete failed', 'error');
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem' }}>Customer CRM</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Manage client accounts, business leads, GST compliance, and scheduled follow-ups.
          </p>
        </div>
        {(user?.role === 'ADMIN' || user?.role === 'SALES') && (
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingCustomer(null);
              setIsModalOpen(true);
            }}
          >
            <Plus size={18} />
            <span>Add New Customer</span>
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
            placeholder="Search by customer name, mobile, business, email..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <select
          className="form-select"
          style={{ width: '160px' }}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Statuses</option>
          <option value="LEAD">LEAD</option>
          <option value="ACTIVE">ACTIVE</option>
          <option value="INACTIVE">INACTIVE</option>
        </select>

        <select
          className="form-select"
          style={{ width: '170px' }}
          value={typeFilter}
          onChange={(e) => {
            setTypeFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Customer Types</option>
          <option value="WHOLESALE">WHOLESALE</option>
          <option value="DISTRIBUTOR">DISTRIBUTOR</option>
          <option value="RETAIL">RETAIL</option>
        </select>
      </div>

      {/* Customer Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Customer / Business</th>
              <th>Contact Info</th>
              <th>Type</th>
              <th>GST Number</th>
              <th>Status</th>
              <th>Follow-up</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>
                  Loading customer database...
                </td>
              </tr>
            ) : !data || data.data.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No customers found matching search filters.
                </td>
              </tr>
            ) : (
              data.data.map((cust) => (
                <tr key={cust.id}>
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{cust.customerName}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>{cust.businessName}</div>
                  </td>
                  <td>
                    <div style={{ fontSize: '0.85rem' }}>{cust.mobile}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{cust.email}</div>
                  </td>
                  <td>
                    <Badge status={cust.customerType} />
                  </td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.825rem' }}>{cust.gstNumber}</td>
                  <td>
                    <Badge status={cust.status} />
                  </td>
                  <td style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                    {cust.followUpDate ? new Date(cust.followUpDate).toLocaleDateString() : 'None Scheduled'}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                      <button
                        className="btn btn-outline btn-sm"
                        title="View Details & Followups"
                        onClick={() => navigate(`/customers/${cust.id}`)}
                      >
                        <Eye size={14} />
                      </button>
                      {(user?.role === 'ADMIN' || user?.role === 'SALES') && (
                        <button
                          className="btn btn-outline btn-sm"
                          title="Edit Customer"
                          onClick={() => {
                            setEditingCustomer(cust);
                            setIsModalOpen(true);
                          }}
                        >
                          <Edit3 size={14} />
                        </button>
                      )}
                      {user?.role === 'ADMIN' && (
                        <button
                          className="btn btn-outline btn-sm"
                          style={{ color: '#f87171' }}
                          title="Delete Customer"
                          onClick={() => handleDelete(cust.id, cust.customerName)}
                        >
                          <Trash2 size={14} />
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

      {/* Customer Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingCustomer ? 'Edit Customer Account' : 'Register New Customer'}
      >
        <CustomerForm
          customer={editingCustomer}
          onSuccess={() => {
            setIsModalOpen(false);
            refetch();
          }}
          onCancel={() => setIsModalOpen(false)}
        />
      </Modal>
    </div>
  );
};
