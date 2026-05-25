const variantMap = {
  default: 'bg-dark-700 text-dark-300',
  primary: 'bg-brand-500/20 text-brand-300 border border-brand-500/30',
  success: 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30',
  warning: 'bg-yellow-500/20 text-yellow-300 border border-yellow-500/30',
  danger: 'bg-red-500/20 text-red-300 border border-red-500/30',
  purple: 'bg-purple-500/20 text-purple-300 border border-purple-500/30',
  blue: 'bg-blue-500/20 text-blue-300 border border-blue-500/30',
  orange: 'bg-orange-500/20 text-orange-300 border border-orange-500/30',
};

const Badge = ({ children, variant = 'default', className = '', dot = false }) => (
  <span className={`badge ${variantMap[variant]} ${className}`}>
    {dot && (
      <span className={`status-dot mr-1.5 ${
        variant === 'success' ? 'bg-emerald-400' :
        variant === 'danger' ? 'bg-red-400' :
        variant === 'warning' ? 'bg-yellow-400' : 'bg-brand-400'
      }`} />
    )}
    {children}
  </span>
);

export const PriorityBadge = ({ priority }) => {
  const map = {
    high: { variant: 'danger', label: 'High' },
    medium: { variant: 'warning', label: 'Medium' },
    low: { variant: 'success', label: 'Low' },
  };
  const { variant, label } = map[priority] || map.medium;
  return <Badge variant={variant}>{label}</Badge>;
};

export const StatusBadge = ({ status }) => {
  const map = {
    active: { variant: 'success', label: 'Active' },
    archived: { variant: 'default', label: 'Archived' },
    completed: { variant: 'primary', label: 'Completed' },
  };
  const { variant, label } = map[status] || map.active;
  return <Badge variant={variant} dot>{label}</Badge>;
};

export default Badge;
