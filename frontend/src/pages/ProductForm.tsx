import React, { useState, useEffect } from 'react';
import { Product } from '../types';
import { productService } from '../services/productService';
import { useToast } from '../contexts/ToastContext';

interface ProductFormProps {
  product?: Product | null;
  onSuccess: () => void;
  onCancel: () => void;
}

export const ProductForm: React.FC<ProductFormProps> = ({ product, onSuccess, onCancel }) => {
  const { showToast } = useToast();
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    productName: '',
    sku: '',
    category: '',
    unitPrice: 0,
    currentStock: 0,
    minimumStockAlert: 10,
    warehouseLocation: '',
    imageUrl: '',
  });

  useEffect(() => {
    if (product) {
      setFormData({
        productName: product.productName || '',
        sku: product.sku || '',
        category: product.category || '',
        unitPrice: product.unitPrice || 0,
        currentStock: product.currentStock || 0,
        minimumStockAlert: product.minimumStockAlert ?? 10,
        warehouseLocation: product.warehouseLocation || '',
        imageUrl: product.imageUrl || '',
      });
    }
  }, [product]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (product) {
        await productService.updateProduct(product.id, formData);
        showToast('Product updated successfully!');
      } else {
        await productService.createProduct(formData);
        showToast('Product created successfully!');
      }
      onSuccess();
    } catch (err: any) {
      const msg = err.response?.data?.message || 'Failed to save product.';
      showToast(msg, 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="grid-2">
        <div className="form-group">
          <label className="form-label">Product Name *</label>
          <input
            type="text"
            required
            className="form-input"
            value={formData.productName}
            onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
            placeholder="e.g. Industrial Ball Valve 2-Inch"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Stock Keeping Unit (SKU) *</label>
          <input
            type="text"
            required
            className="form-input"
            value={formData.sku}
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
            placeholder="e.g. VALVE-BV2-001"
          />
        </div>
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label className="form-label">Category *</label>
          <input
            type="text"
            required
            className="form-input"
            value={formData.category}
            onChange={(e) => setFormData({ ...formData, category: e.target.value })}
            placeholder="e.g. Valves & Fittings"
          />
        </div>

        <div className="form-group">
          <label className="form-label">Wholesale Unit Price ($ / ₹) *</label>
          <input
            type="number"
            step="0.01"
            required
            className="form-input"
            value={formData.unitPrice}
            onChange={(e) => setFormData({ ...formData, unitPrice: parseFloat(e.target.value) || 0 })}
          />
        </div>
      </div>

      <div className="grid-2">
        <div className="form-group">
          <label className="form-label">Initial Current Stock *</label>
          <input
            type="number"
            required
            className="form-input"
            value={formData.currentStock}
            onChange={(e) => setFormData({ ...formData, currentStock: parseInt(e.target.value, 10) || 0 })}
          />
        </div>

        <div className="form-group">
          <label className="form-label">Minimum Stock Alert Threshold *</label>
          <input
            type="number"
            required
            className="form-input"
            value={formData.minimumStockAlert}
            onChange={(e) => setFormData({ ...formData, minimumStockAlert: parseInt(e.target.value, 10) || 0 })}
          />
        </div>
      </div>

      <div className="form-group">
        <label className="form-label">Warehouse Rack & Bay Location *</label>
        <input
          type="text"
          required
          className="form-input"
          value={formData.warehouseLocation}
          onChange={(e) => setFormData({ ...formData, warehouseLocation: e.target.value })}
          placeholder="e.g. Aisle 3, Shelf B2"
        />
      </div>

      <div className="form-group">
        <label className="form-label">Image URL (Optional)</label>
        <input
          type="url"
          className="form-input"
          value={formData.imageUrl}
          onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
          placeholder="https://images.example.com/product.jpg"
        />
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.25rem' }}>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" disabled={loading} className="btn btn-primary">
          {loading ? 'Saving...' : product ? 'Update Product' : 'Create Product'}
        </button>
      </div>
    </form>
  );
};
