import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { stockService } from '../services/stockService';
import { productService } from '../services/productService';
import { MovementType } from '../types';
import { Modal } from '../components/Modal';
import { Pagination } from '../components/Pagination';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';
import { ArrowUpRight, ArrowDownLeft, Plus, History, Boxes } from 'lucide-react';

export const Inventory = () => {
  const { showToast } = useToast();
  const { user } = useAuth();

  const [page, setPage] = useState(1);
  const [movementFilter, setMovementFilter] = useState('');

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [productId, setProductId] = useState('');
  const [quantity, setQuantity] = useState(10);
  const [movementType, setMovementType] = useState<MovementType>('IN');
  const [reason, setReason] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['stockMovements', page, movementFilter],
    queryFn: () =>
      stockService.getStockMovements({
        page,
        limit: 10,
        movementType: (movementFilter as MovementType) || undefined,
      }),
  });

  const { data: productsData } = useQuery({
    queryKey: ['allProductsList'],
    queryFn: () => productService.getProducts({ limit: 100 }),
  });

  const handleStockAdjustment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!productId) {
      showToast('Please select a product', 'error');
      return;
    }
    setSubmitting(true);
    try {
      await stockService.createStockMovement({
        productId,
        quantity,
        movementType,
        reason,
      });
      showToast(`Stock ${movementType === 'IN' ? 'Intake' : 'Outtake'} recorded successfully!`);
      setIsModalOpen(false);
      setQuantity(10);
      setReason('');
      refetch();
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Stock movement failed', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <div>
          <h1 style={{ fontSize: '1.6rem' }}>Stock & Inventory Audit Trail</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Real-time tracking of stock intakes (IN), sales challan dispatches (OUT), and manual stock adjustments.
          </p>
        </div>
        {(user?.role === 'ADMIN' || user?.role === 'WAREHOUSE') && (
          <button className="btn btn-primary" onClick={() => setIsModalOpen(true)}>
            <Plus size={18} />
            <span>Manual Stock Adjustment</span>
          </button>
        )}
      </div>

      {/* Filter Bar */}
      <div className="card" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
          Filter Movement Type:
        </div>
        <select
          className="form-select"
          style={{ width: '160px' }}
          value={movementFilter}
          onChange={(e) => {
            setMovementFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Movements</option>
          <option value="IN">Stock IN (+)</option>
          <option value="OUT">Stock OUT (-)</option>
        </select>
      </div>

      {/* Movements Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Product Name</th>
              <th>SKU</th>
              <th>Type</th>
              <th>Quantity</th>
              <th>Reason / Reference</th>
              <th>Recorded By</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>
                  Loading stock movements audit log...
                </td>
              </tr>
            ) : !data || data.data.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No stock movement history recorded yet.
                </td>
              </tr>
            ) : (
              data.data.map((move) => (
                <tr key={move.id}>
                  <td style={{ fontSize: '0.825rem', color: 'var(--text-secondary)' }}>
                    {new Date(move.createdAt).toLocaleString()}
                  </td>
                  <td style={{ fontWeight: 600 }}>{move.product?.productName}</td>
                  <td style={{ fontFamily: 'monospace', fontSize: '0.825rem' }}>{move.product?.sku}</td>
                  <td>
                    <span
                      className={`badge ${move.movementType === 'IN' ? 'badge-success' : 'badge-danger'}`}
                      style={{ display: 'inline-flex', alignItems: 'center', gap: '0.2rem' }}
                    >
                      {move.movementType === 'IN' ? <ArrowDownLeft size={12} /> : <ArrowUpRight size={12} />}
                      {move.movementType}
                    </span>
                  </td>
                  <td>
                    <span
                      style={{
                        fontWeight: 700,
                        color: move.movementType === 'IN' ? '#34d399' : '#f87171',
                      }}
                    >
                      {move.movementType === 'IN' ? `+${move.quantity}` : `-${move.quantity}`}
                    </span>
                  </td>
                  <td style={{ fontSize: '0.85rem' }}>{move.reason}</td>
                  <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{move.creator?.name}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      <Pagination meta={data?.meta} onPageChange={setPage} />

      {/* Manual Stock Adjustment Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Record Manual Stock Movement"
      >
        <form onSubmit={handleStockAdjustment}>
          <div className="form-group">
            <label className="form-label">Select Product SKU *</label>
            <select
              className="form-select"
              required
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
            >
              <option value="">-- Choose Product --</option>
              {productsData?.data.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.productName} ({p.sku}) — Current Stock: {p.currentStock}
                </option>
              ))}
            </select>
          </div>

          <div className="grid-2">
            <div className="form-group">
              <label className="form-label">Movement Type *</label>
              <select
                className="form-select"
                value={movementType}
                onChange={(e) => setMovementType(e.target.value as MovementType)}
              >
                <option value="IN">Stock IN (Intake / Addition)</option>
                <option value="OUT">Stock OUT (Removal / Loss / Damage)</option>
              </select>
            </div>

            <div className="form-group">
              <label className="form-label">Quantity Units *</label>
              <input
                type="number"
                min="1"
                required
                className="form-input"
                value={quantity}
                onChange={(e) => setQuantity(parseInt(e.target.value, 10) || 1)}
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Reason / Justification *</label>
            <input
              type="text"
              required
              className="form-input"
              placeholder="e.g. Warehouse Batch Intake, Damage Return, Physical Audit Sync"
              value={reason}
              onChange={(e) => setReason(e.target.value)}
            />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
            <button type="button" className="btn btn-secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </button>
            <button type="submit" disabled={submitting} className="btn btn-primary">
              {submitting ? 'Updating Inventory...' : 'Confirm Stock Movement'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
