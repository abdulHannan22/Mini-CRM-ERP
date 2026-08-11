import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { productService } from '../services/productService';
import { Product } from '../types';
import { Modal } from '../components/Modal';
import { Pagination } from '../components/Pagination';
import { ProductForm } from './ProductForm';
import { Search, Plus, Edit3, Trash2, AlertTriangle, PackageCheck } from 'lucide-react';
import { useToast } from '../contexts/ToastContext';
import { useAuth } from '../contexts/AuthContext';

export const Products: React.FC = () => {
  const { showToast } = useToast();
  const { user } = useAuth();

  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [lowStockFilter, setLowStockFilter] = useState(false);

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const { data, isLoading, refetch } = useQuery({
    queryKey: ['products', page, search, categoryFilter, lowStockFilter],
    queryFn: () =>
      productService.getProducts({
        page,
        limit: 8,
        search: search || undefined,
        category: categoryFilter || undefined,
        lowStock: lowStockFilter ? 'true' : undefined,
      }),
  });

  const handleDelete = async (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete product '${name}'?`)) {
      try {
        await productService.deleteProduct(id);
        showToast('Product deleted successfully');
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
          <h1 style={{ fontSize: '1.6rem' }}>Products Master</h1>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
            Central catalog of inventory SKUs, wholesale unit prices, location mapping, and safety stock levels.
          </p>
        </div>
        {(user?.role === 'ADMIN' || user?.role === 'WAREHOUSE') && (
          <button
            className="btn btn-primary"
            onClick={() => {
              setEditingProduct(null);
              setIsModalOpen(true);
            }}
          >
            <Plus size={18} />
            <span>Add New Product</span>
          </button>
        )}
      </div>

      {/* Filter controls */}
      <div className="card" style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
        <div style={{ flex: 1, minWidth: '240px', position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-input"
            style={{ paddingLeft: '2.2rem' }}
            placeholder="Search by product name, SKU, category, location..."
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setPage(1);
            }}
          />
        </div>

        <button
          className={`btn ${lowStockFilter ? 'btn-warning' : 'btn-outline'}`}
          onClick={() => {
            setLowStockFilter(!lowStockFilter);
            setPage(1);
          }}
          style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}
        >
          <AlertTriangle size={16} />
          <span>Low Stock Only</span>
        </button>
      </div>

      {/* Product Table */}
      <div className="table-container">
        <table className="data-table">
          <thead>
            <tr>
              <th>Product & SKU</th>
              <th>Category</th>
              <th>Unit Price</th>
              <th>Current Stock</th>
              <th>Min Alert Limit</th>
              <th>Warehouse Location</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem' }}>
                  Loading catalog inventory...
                </td>
              </tr>
            ) : !data || data.data.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  No products found in database matching criteria.
                </td>
              </tr>
            ) : (
              data.data.map((prod) => {
                const isLowStock = prod.currentStock <= prod.minimumStockAlert;
                return (
                  <tr key={prod.id} style={{ backgroundColor: isLowStock ? 'rgba(245, 158, 11, 0.05)' : undefined }}>
                    <td>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{prod.productName}</div>
                      <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontFamily: 'monospace' }}>
                        SKU: {prod.sku}
                      </div>
                    </td>
                    <td>
                      <span className="badge badge-muted">{prod.category}</span>
                    </td>
                    <td style={{ fontWeight: 600 }}>${prod.unitPrice.toFixed(2)}</td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span style={{ fontWeight: 700, fontSize: '0.95rem', color: isLowStock ? '#f87171' : '#34d399' }}>
                          {prod.currentStock} units
                        </span>
                        {isLowStock && (
                          <span className="badge badge-danger" title="Stock below alert threshold!">
                            <AlertTriangle size={12} /> Low
                          </span>
                        )}
                      </div>
                    </td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{prod.minimumStockAlert} units</td>
                    <td style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{prod.warehouseLocation}</td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'inline-flex', gap: '0.4rem' }}>
                        {(user?.role === 'ADMIN' || user?.role === 'WAREHOUSE') && (
                          <button
                            className="btn btn-outline btn-sm"
                            title="Edit Product"
                            onClick={() => {
                              setEditingProduct(prod);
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
                            title="Delete Product"
                            onClick={() => handleDelete(prod.id, prod.productName)}
                          >
                            <Trash2 size={14} />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      <Pagination meta={data?.meta} onPageChange={setPage} />

      {/* Product Form Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProduct ? 'Edit Product Item' : 'Add New Inventory Product'}
      >
        <ProductForm
          product={editingProduct}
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
