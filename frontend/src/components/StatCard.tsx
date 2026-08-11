import React from 'react';
import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: 'primary' | 'success' | 'warning' | 'danger' | 'info';
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtitle,
  icon: Icon,
  color = 'primary',
}) => {
  const colorMap = {
    primary: { bg: 'var(--primary-light)', text: '#818cf8' },
    success: { bg: 'var(--success-light)', text: '#34d399' },
    warning: { bg: 'var(--warning-light)', text: '#fbbf24' },
    danger: { bg: 'var(--danger-light)', text: '#f87171' },
    info: { bg: 'var(--info-light)', text: '#60a5fa' },
  };

  const currentStyle = colorMap[color];

  return (
    <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.2rem' }}>
      <div
        style={{
          width: '52px',
          height: '52px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: currentStyle.bg,
          color: currentStyle.text,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          flexShrink: 0,
        }}
      >
        <Icon size={26} />
      </div>
      <div>
        <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.05em', fontWeight: 600 }}>
          {title}
        </div>
        <div style={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1.2, margin: '0.2rem 0' }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            {subtitle}
          </div>
        )}
      </div>
    </div>
  );
};
