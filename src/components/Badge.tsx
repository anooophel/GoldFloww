interface BadgeProps {
  label: string;
  variant: 'buy' | 'sell' | 'neutral';
}

export function Badge({ label, variant }: BadgeProps) {
  return <span className={`badge badge--${variant}`}>{label}</span>;
}
