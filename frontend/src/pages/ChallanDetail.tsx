import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useQuery } from '@tanstack/react-query';
import { challanService } from '../services/challanService';
import { Badge } from '../components/Badge';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';
import { ArrowLeft, Printer, CheckCircle2, XCircle, Building2, User, Phone, MapPin } from 'lucide-react';

export const ChallanDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { showToast } = useToast();
  const { user } = useAuth();

  const { data: challan, isLoading, refetch } = useQuery({
    queryKey: ['challan', id],
    queryFn: () => challanService.getChallanById(id!),
    enabled: !!id,
  });

  const handleConfirm = async () => {
    if (!challan) return;
    if (window.confirm(`Confirm Sales Challan '${challan.challanNumber}'? This will deduct inventory.`)) {
      try {
        await challanService.confirmChallan(challan.id);
        showToast(`Challan ${challan.challanNumber} confirmed successfully!`);
        refetch();
      } catch (err: any) {
        showToast(err.response?.data?.message || 'Confirmation failed.', 'error');
      }
    }
  };

  const handleCancel = async () => {
    if (!challan) return;
    if (window.confirm(`Cancel Sales Challan '${challan.challanNumber}'?`)) {
      try {
        await challanService.cancelChallan(challan.id);
        showToast(`Challan ${challan.challanNumber} cancelled.`);
        refetch();
      } catch (err: any) {
        showToast(err.response?.data?.message || 'Cancellation failed.', 'error');
      }
    }
  };

  const handlePrint = () => {
    window.print();
  };

  if (isLoading) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-secondary)' }}>Loading sales challan document...</div>;
  }

  if (!challan) {
    return <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--danger)' }}>Sales Challan not found.</div>;
  }

  const grandTotal = (challan.items || []).reduce(
    (acc, item) => acc + item.unitPriceSnapshot * item.quantity,
    0
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Top action bar (hidden on print) */}
      <div className="no-print" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <button className="btn btn-outline btn-sm" onClick={() => navigate('/challans')}>
          <ArrowLeft size={16} /> Back to Challans List
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button className="btn btn-secondary btn-sm" onClick={handlePrint}>
            <Printer size={16} /> Print Delivery Challan
          </button>

          {challan.status === 'DRAFT' && (
            <>
              <button className="btn btn-success btn-sm" onClick={handleConfirm}>
                <CheckCircle2 size={16} /> Confirm & Deduct Stock
              </button>
              <button className="btn btn-outline btn-sm" style={{ color: '#f87171' }} onClick={handleCancel}>
                <XCircle size={16} /> Cancel Challan
              </button>
            </>
          )}

          {challan.status === 'CONFIRMED' && (user?.role === 'ADMIN' || user?.role === 'ACCOUNTS') && (
            <button className="btn btn-outline btn-sm" style={{ color: '#f87171' }} onClick={handleCancel}>
              <XCircle size={16} /> Cancel Confirmed Challan
            </button>
          )}
        </div>
      </div>

      {/* Invoice Document Box */}
      <div className="card" style={{ background: '#1e293b', border: '1px solid var(--border-color)', padding: '2.5rem' }}>
        {/* Invoice Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '2px solid var(--border-color)', paddingBottom: '1.5rem', marginBottom: '1.75rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.4rem' }}>
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'linear-gradient(135deg, #6366f1, #818cf8)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'white',
                }}
              >
                <Building2 size={18} />
              </div>
              <h2 style={{ fontSize: '1.4rem' }}>Wholesale Operations Portal Ltd</h2>
            </div>
            <p style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
              100 Industrial Parkway, Distribution Hub Zone 4<br />
              GSTIN: 27AAAAA0000A1Z5 • Email: logistics@mini-erp-crm.com
            </p>
          </div>

          <div style={{ textAlign: 'right' }}>
            <h1 style={{ fontSize: '1.5rem', fontFamily: 'monospace', color: '#818cf8', marginBottom: '0.3rem' }}>
              {challan.challanNumber}
            </h1>
            <div style={{ marginBottom: '0.4rem' }}>
              <Badge status={challan.status} />
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Date Issued: {new Date(challan.createdAt).toLocaleDateString()}
            </div>
            <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Created By: {challan.creator?.name || 'System User'}
            </div>
          </div>
        </div>

        {/* Customer Address Details */}
        <div style={{ marginBottom: '2rem', padding: '1rem 1.25rem', backgroundColor: 'var(--bg-main)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--text-muted)', fontWeight: 700, marginBottom: '0.4rem' }}>
            DELIVERY RECIPIENT / CUSTOMER BILL TO:
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '1.05rem', color: 'var(--text-primary)' }}>{challan.customer?.customerName}</div>
              <div style={{ fontSize: '0.9rem', color: '#818cf8', fontWeight: 600 }}>{challan.customer?.businessName}</div>
              <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', display: 'flex', alignItems: 'center', gap: '0.3rem', marginTop: '0.2rem' }}>
                <MapPin size={14} /> {challan.customer?.address}
              </div>
            </div>

            <div style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
              <div><strong>GSTIN:</strong> {challan.customer?.gstNumber}</div>
              <div><strong>Mobile:</strong> {challan.customer?.mobile}</div>
              <div><strong>Email:</strong> {challan.customer?.email}</div>
            </div>
          </div>
        </div>

        {/* Itemized Table */}
        <div className="table-container" style={{ marginBottom: '1.75rem' }}>
          <table className="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Product Description Snapshot</th>
                <th>SKU Snapshot</th>
                <th>Unit Price</th>
                <th>Quantity</th>
                <th style={{ textAlign: 'right' }}>Total Amount</th>
              </tr>
            </thead>
            <tbody>
              {challan.items?.map((item, index) => {
                const lineTotal = item.unitPriceSnapshot * item.quantity;
                return (
                  <tr key={item.id || index}>
                    <td style={{ color: 'var(--text-muted)' }}>{index + 1}</td>
                    <td style={{ fontWeight: 600 }}>{item.productNameSnapshot}</td>
                    <td style={{ fontFamily: 'monospace', fontSize: '0.825rem' }}>{item.skuSnapshot}</td>
                    <td>${item.unitPriceSnapshot.toFixed(2)}</td>
                    <td style={{ fontWeight: 700 }}>{item.quantity} units</td>
                    <td style={{ textAlign: 'right', fontWeight: 700, color: 'var(--text-primary)' }}>
                      ${lineTotal.toFixed(2)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {/* Grand Total Footer */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
          <div style={{ fontSize: '0.825rem', color: 'var(--text-muted)', maxWidth: '400px' }}>
            * Note: Goods delivered in good condition as per Sales Challan agreement. Inventory snapshot values locked at time of challan issuance.
          </div>

          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Total Quantity: <strong>{challan.totalQuantity} Units</strong>
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
              Grand Total: <span style={{ color: '#34d399' }}>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
