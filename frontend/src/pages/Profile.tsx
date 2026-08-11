import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Badge } from '../components/Badge';
import { ShieldCheck, Mail, Calendar, User, Key, Building2 } from 'lucide-react';

export const Profile: React.FC = () => {
  const { user } = useAuth();

  if (!user) return null;

  const rolePermissions: Record<string, string[]> = {
    ADMIN: [
      'Full System Access',
      'User Management & Role Assignment',
      'Customer CRM Create / Edit / Delete',
      'Products Master & Stock Movements',
      'Sales Challans Draft / Confirm / Cancel',
      'System Audit & Reports',
    ],
    SALES: [
      'Customer CRM Create & Edit',
      'Customer Follow-Up Logger',
      'Product Master Read Access',
      'Sales Challan Creation & Draft Management',
    ],
    WAREHOUSE: [
      'Product Master Create & Edit',
      'Manual Stock Intake & Outtake Adjustment',
      'Stock Movement Audit Logging',
      'Sales Challan Confirmation & Stock Deduction',
    ],
    ACCOUNTS: [
      'Financial Ledger & Sales Challan Review',
      'Sales Challan Confirmation & Audit',
      'Customer Account Reports',
    ],
  };

  const userPerms = rolePermissions[user.role] || [];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem', maxWidth: '900px' }}>
      <div>
        <h1 style={{ fontSize: '1.6rem' }}>User Profile & Role Privileges</h1>
        <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
          Authenticated user account overview, session credentials, and assigned RBAC permissions.
        </p>
      </div>

      <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
        <div
          style={{
            width: '72px',
            height: '72px',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, #6366f1, #a855f7)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '1.75rem',
            fontWeight: 800,
            color: 'white',
            boxShadow: '0 8px 24px rgba(99, 102, 241, 0.35)',
          }}
        >
          {user.name.charAt(0).toUpperCase()}
        </div>

        <div>
          <h2 style={{ fontSize: '1.4rem', marginBottom: '0.2rem' }}>{user.name}</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{user.email}</span>
            <Badge status={user.role} />
          </div>
        </div>
      </div>

      <div className="grid-2">
        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <User size={18} /> Account Details
          </h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
            <div><strong>Account ID:</strong> <span style={{ fontFamily: 'monospace' }}>{user.id}</span></div>
            <div><strong>Email Address:</strong> {user.email}</div>
            <div><strong>Assigned Role:</strong> {user.role}</div>
            <div><strong>Member Since:</strong> {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</div>
          </div>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.1rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={18} color="#34d399" /> Role Privileges ({user.role})
          </h3>
          <ul style={{ listStyleType: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            {userPerms.map((perm, i) => (
              <li key={i} style={{ fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-primary)' }}>
                <span style={{ color: '#34d399', fontWeight: 'bold' }}>✓</span> {perm}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};
