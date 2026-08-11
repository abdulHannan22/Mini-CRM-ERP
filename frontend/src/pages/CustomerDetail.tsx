import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { customerService } from '../services/customerService';
import { Badge } from '../components/Badge';
import { Modal } from '../components/Modal';
import { useToast } from '../contexts/ToastContext';
import {
  ArrowLeft,
  Building,
  Phone,
  Mail,
  MapPin,
  FileText,
  Calendar,
  Plus,
  Clock,
  UserCheck,
} from 'lucide-react';

export const CustomerDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [isFollowUpModalOpen, setIsFollowUpModalOpen] = useState(false);
  const [followUpNote, setFollowUpNote] = useState('');
  const [followUpDate, setFollowUpDate] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { data: customer, isLoading, refetch } = useQuery({
    queryKey: ['customer', id],
    queryFn: () => customerService.getCustomerById(id!),
    enabled: !!id,
  });

  const handleAddFollowUp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setSubmitting(true);
    try {
      await customerService.addFollowUp(id, followUpNote, followUpDate);
      showToast('Follow-up recorded successfully!');
      setIsFollowUpModalOpen(false);
      setFollowUpNote('');
      setFollowUpDate('');
      refetch();
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Failed to log follow-up.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  if (isLoading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading customer record...</div>;
  }

  if (!customer) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--danger)' }}>Customer not found.</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Back button & title */}
      <div>
        <button className="btn btn-outline btn-sm" style={{ marginBottom: '0.75rem' }} onClick={() => navigate('/customers')}>
          <ArrowLeft size={16} /> Back to Customers
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <h1 style={{ fontSize: '1.75rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              {customer.customerName}
              <Badge status={customer.status} />
              <Badge status={customer.customerType} />
            </h1>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              {customer.businessName} • GST: <span style={{ fontFamily: 'monospace' }}>{customer.gstNumber}</span>
            </p>
          </div>

          <button className="btn btn-primary" onClick={() => setIsFollowUpModalOpen(true)}>
            <Plus size={16} /> Log New Follow-Up
          </button>
        </div>
      </div>

      {/* Main Info Grid */}
      <div className="grid-3">
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: '#818cf8', fontWeight: 600 }}>
            <Building size={18} /> Business Information
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem' }}>
            <div><strong>Business:</strong> {customer.businessName}</div>
            <div><strong>GST:</strong> {customer.gstNumber}</div>
            <div><strong>Customer Type:</strong> {customer.customerType}</div>
            <div><strong>Account Creator:</strong> {customer.creator?.name || 'System'}</div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: '#34d399', fontWeight: 600 }}>
            <Phone size={18} /> Contact & Address
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.875rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Phone size={14} /> {customer.mobile}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}><Mail size={14} /> {customer.email}</div>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.4rem', marginTop: '0.2rem' }}>
              <MapPin size={14} style={{ flexShrink: 0, marginTop: '3px' }} />
              <span>{customer.address}</span>
            </div>
          </div>
        </div>

        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem', color: '#fbbf24', fontWeight: 600 }}>
            <Calendar size={18} /> Scheduled Follow-Up
          </div>
          <div style={{ fontSize: '0.875rem' }}>
            <div style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.4rem' }}>
              {customer.followUpDate ? new Date(customer.followUpDate).toLocaleDateString(undefined, { weekday: 'short', year: 'numeric', month: 'short', day: 'numeric' }) : 'No Follow-up Scheduled'}
            </div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.825rem' }}>
              {customer.notes ? customer.notes : 'No notes attached.'}
            </div>
          </div>
        </div>
      </div>

      {/* Follow-up Timeline & Challan History */}
      <div className="grid-2">
        {/* Follow-up Log History */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Clock size={18} /> Follow-Up Interaction History
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {!customer.followUps || customer.followUps.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No previous follow-up records.</div>
            ) : (
              customer.followUps.map((log) => (
                <div
                  key={log.id}
                  style={{
                    padding: '0.85rem 1rem',
                    backgroundColor: 'var(--bg-main)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                    <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#818cf8', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                      <UserCheck size={14} /> Logged by {log.creator?.name}
                    </span>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Scheduled for: {new Date(log.followUpDate).toLocaleDateString()}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.875rem', color: 'var(--text-primary)' }}>{log.note}</div>
                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.4rem' }}>
                    Logged on {new Date(log.createdAt).toLocaleString()}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Customer Sales Challans */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileText size={18} /> Recent Sales Challans
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            {!customer.challans || customer.challans.length === 0 ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No sales challans issued for this customer yet.</div>
            ) : (
              customer.challans.map((ch) => (
                <div
                  key={ch.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--bg-main)',
                    borderRadius: 'var(--radius-md)',
                    border: '1px solid var(--border-color)',
                    cursor: 'pointer',
                  }}
                  onClick={() => navigate(`/challans/${ch.id}`)}
                >
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-primary)' }}>{ch.challanNumber}</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                      Total Qty: {ch.totalQuantity} items • {new Date(ch.createdAt).toLocaleDateString()}
                    </div>
                  </div>
                  <Badge status={ch.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* Follow-up Modal */}
      <Modal
        isOpen={isFollowUpModalOpen}
        onClose={() => setIsFollowUpModalOpen(false)}
        title="Log Customer Follow-up Interaction"
      >
        <form onSubmit={handleAddFollowUp}>
          <div className="form-group">
            <label className="form-label">Follow-up Target Date *</label>
            <input
              type="date"
              required
              className="form-input"
              value={followUpDate}
              onChange={(e) => setFollowUpDate(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label className="form-label">Interaction Log / Discussion Notes *</label>
            <textarea
              rows={4}
              required
              className="form-textarea"
              placeholder="e.g. Spoke with procurement manager. Discussion on pricing discount for 50 units of valves."
              value={followUpNote}
              onChange={(e) => setFollowUpNote(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsFollowUpModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting ? 'Recording Log...' : 'Save Follow-Up Log'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
