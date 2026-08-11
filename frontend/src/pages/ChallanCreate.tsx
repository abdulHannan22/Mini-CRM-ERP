import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { customerService } from '../services/customerService';
import { productService } from '../services/productService';
import { challanService } from '../services/challanService';
import { useNavigate } from 'react-router-dom';
import { useToast } from '../contexts/ToastContext';
import { ArrowLeft, Plus, Trash2, AlertCircle, ShoppingCart } from 'lucide-react';

interface ChallanRowItem {
  productId: string;
  quantity: number;
}

export const ChallanCreate: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [customerId, setCustomerId] = useState('');
  const [items, setItems] = useState<ChallanRowItem[]>([
    { productId: '', quantity: 1 },
  ]);
  const [submitting, setSubmitting] = useState(false);

  const { data: customersData } = useQuery({
    queryKey: ['allCustomersList'],
    queryFn: () => customerService.getCustomers({ limit: 100 }),
  });

  const { data: productsData } = useQuery({
    queryKey: ['allProductsList'],
    queryFn: () => productService.getProducts({ limit: 100 }),
  });

  const productMap = new Map(productsData?.data.map((p) => [p.id, p]));

  const handleAddItemRow = () => {
    setItems((prev) => [...prev, { productId: '', quantity: 1 }]);
  };

  const handleRemoveItemRow = (index: number) => {
    if (items.length <= 1) {
      showToast('Challan must contain at least one item row.', 'info');
      return;
    }
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const handleItemChange = (index: number, field: keyof ChallanRowItem, value: any) => {
    setItems((prev) => {
      const updated = [...prev];
      updated[index] = { ...updated[index], [field]: value };
      return updated;
    });
  };

  // Grand Total Calculation
  const grandTotal = items.reduce((acc, item) => {
    const prod = productMap.get(item.productId);
    return acc + (prod ? prod.unitPrice * item.quantity : 0);
  }, 0);

  const totalQuantity = items.reduce((acc, item) => acc + (item.quantity || 0), 0);

  const handleCreateDraft = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerId) {
      showToast('Please select a customer.', 'error');
      return;
    }

    const invalidItems = items.some((i) => !i.productId || i.quantity <= 0);
    if (invalidItems) {
      showToast('Please select valid products and positive quantities for all items.', 'error');
      return;
    }

    setSubmitting(true);
    try {
      const challan = await challanService.createChallan({ customerId, items });
      showToast(`Sales Challan ${challan.challanNumber} saved as DRAFT!`);
      navigate(`/challans/${challan.id}`);
    } catch (err: any) {
      showToast(err.response?.data?.message || 'Failed to create sales challan.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      <div>
        <button className="btn btn-outline btn-sm" style={{ marginBottom: '0.75rem' }} onClick={() => navigate('/challans')}>
          <ArrowLeft size={16} /> Back to Challans
        </button>
        <h1 style={{ fontSize: '1.6rem' }}>Create New Sales Delivery Challan</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Select customer account and construct line items with live stock verification.
        </p>
      </div>

      <form onSubmit={handleCreateDraft} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        {/* Customer Select Card */}
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShoppingCart size={18} /> Customer Information
          </h3>

          <div className="form-group" style={{ marginBottom: 0 }}>
            <label className="form-label">Select Customer Account *</label>
            <select
              className="form-select"
              required
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
            >
              <option value="">-- Choose Customer --</option>
              {customersData?.data.map((cust) => (
                <option key={cust.id} value={cust.id}>
                  {cust.customerName} — {cust.businessName} ({cust.customerType})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Dynamic Items Table */}
        <div className="card">
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem' }}>Line Items Selection</h3>
            <button type="button" className="btn btn-outline btn-sm" onClick={handleAddItemRow}>
              <Plus size={16} /> Add Product Row
            </button>
          </div>

          <div className="table-container">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Product SKU & Name</th>
                  <th>Stock Available</th>
                  <th>Unit Price</th>
                  <th>Quantity</th>
                  <th>Line Total</th>
                  <th style={{ textAlign: 'right' }}>Remove</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => {
                  const selectedProd = productMap.get(item.productId);
                  const isInsufficient = selectedProd ? selectedProd.currentStock < item.quantity : false;
                  const lineTotal = selectedProd ? selectedProd.unitPrice * item.quantity : 0;

                  return (
                    <tr key={index}>
                      <td style={{ width: '40%' }}>
                        <select
                          className="form-select"
                          required
                          value={item.productId}
                          onChange={(e) => handleItemChange(index, 'productId', e.target.value)}
                        >
                          <option value="">-- Select Product --</option>
                          {productsData?.data.map((p) => (
                            <option key={p.id} value={p.id}>
                              {p.productName} ({p.sku})
                            </option>
                          ))}
                        </select>
                      </td>

                      <td>
                        {selectedProd ? (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                            <span
                              style={{
                                fontWeight: 700,
                                color: isInsufficient ? '#f87171' : '#34d399',
                              }}
                            >
                              {selectedProd.currentStock} units
                            </span>
                            {isInsufficient && (
                              <span style={{ fontSize: '0.75rem', color: '#f87171', display: 'flex', alignItems: 'center', gap: '0.2rem' }}>
                                <AlertCircle size={12} /> Exceeds Stock
                              </span>
                            )}
                          </div>
                        ) : (
                          <span style={{ color: 'var(--text-muted)' }}>-</span>
                        )}
                      </td>

                      <td style={{ fontWeight: 600 }}>
                        {selectedProd ? `$${selectedProd.unitPrice.toFixed(2)}` : '$0.00'}
                      </td>

                      <td style={{ width: '120px' }}>
                        <input
                          type="number"
                          min="1"
                          required
                          className="form-input"
                          value={item.quantity}
                          onChange={(e) =>
                            handleItemChange(index, 'quantity', parseInt(e.target.value, 10) || 1)
                          }
                        />
                      </td>

                      <td style={{ fontWeight: 700, color: 'var(--text-primary)' }}>
                        ${lineTotal.toFixed(2)}
                      </td>

                      <td style={{ textAlign: 'right' }}>
                        <button
                          type="button"
                          className="btn btn-outline btn-sm"
                          style={{ color: '#f87171' }}
                          onClick={() => handleRemoveItemRow(index)}
                        >
                          <Trash2 size={14} />
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Totals Summary */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              marginTop: '1.25rem',
              paddingTop: '1rem',
              borderTop: '1px solid var(--border-color)',
            }}
          >
            <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
              Total Line Items: <strong style={{ color: 'var(--text-primary)' }}>{items.length}</strong> • Total Quantity:{' '}
              <strong style={{ color: 'var(--text-primary)' }}>{totalQuantity} units</strong>
            </div>
            <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
              Estimated Total: <span style={{ color: '#818cf8' }}>${grandTotal.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Form Action Buttons */}
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/challans')}>
            Cancel
          </button>
          <button type="submit" disabled={submitting} className="btn btn-primary">
            {submitting ? 'Generating Challan...' : 'Save Draft Sales Challan'}
          </button>
        </div>
      </form>
    </div>
  );
};
