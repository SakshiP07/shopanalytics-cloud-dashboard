export default function KPICard({ title, value, subtitle, icon: Icon, color = 'orange', trend }) {
  const colors = {
    orange: 'bg-orange-50 text-aws-orange',
    blue: 'bg-blue-50 text-aws-blue',
    green: 'bg-green-50 text-aws-success',
    purple: 'bg-purple-50 text-purple-600',
    navy: 'bg-slate-50 text-aws-navy',
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-xs font-medium uppercase tracking-wide text-aws-gray">{title}</p>
          <p className="mt-2 text-2xl font-bold text-aws-navy">{value}</p>
          {subtitle && <p className="mt-1 text-xs text-aws-gray">{subtitle}</p>}
          {trend && (
            <p className={`mt-1 text-xs font-medium ${trend.positive ? 'text-aws-success' : 'text-aws-danger'}`}>
              {trend.positive ? '↑' : '↓'} {trend.value}
            </p>
          )}
        </div>
        {Icon && (
          <div className={`rounded-lg p-2.5 ${colors[color]}`}>
            <Icon size={20} />
          </div>
        )}
      </div>
    </div>
  );
}
