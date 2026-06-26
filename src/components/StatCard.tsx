import type { LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: string;
  sub?: string;
  icon: LucideIcon;
  accent: 'gold' | 'green' | 'red' | 'blue';
  trend?: 'up' | 'down' | 'neutral';
}

export function StatCard({ label, value, sub, icon: Icon, accent, trend }: StatCardProps) {
  return (
    <div className={`stat-card stat-card--${accent}`}>
      <div className="stat-card__header">
        <span className="stat-card__label">{label}</span>
        <div className={`stat-card__icon-wrap stat-card__icon-wrap--${accent}`}>
          <Icon size={16} strokeWidth={2} />
        </div>
      </div>
      <div className="stat-card__value">{value}</div>
      {sub && (
        <div className={`stat-card__sub ${trend === 'up' ? 'stat-card__sub--up' : trend === 'down' ? 'stat-card__sub--down' : ''}`}>
          {sub}
        </div>
      )}
    </div>
  );
}
