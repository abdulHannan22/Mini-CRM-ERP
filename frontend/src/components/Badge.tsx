import React from 'react';

interface BadgeProps {
  status: string;
}

export const Badge: React.FC<BadgeProps> = ({ status }) => {
  const normalized = status.toUpperCase();

  let badgeClass = 'badge-muted';
  if (['ACTIVE', 'CONFIRMED', 'IN', 'DISTRIBUTOR'].includes(normalized)) {
    badgeClass = 'badge-success';
  } else if (['LEAD', 'DRAFT', 'WHOLESALE'].includes(normalized)) {
    badgeClass = 'badge-warning';
  } else if (['INACTIVE', 'CANCELLED', 'OUT'].includes(normalized)) {
    badgeClass = 'badge-danger';
  } else if (['RETAIL'].includes(normalized)) {
    badgeClass = 'badge-info';
  }

  return <span className={`badge ${badgeClass}`}>{status}</span>;
};
