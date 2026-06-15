import { getStatusColor } from '../../utils/formatters';

export default function ProgressBar({ label, value, max = 100, unit = '%', status, showValue = true }) {
  const percent = Math.min((value / max) * 100, 100);

  const barColor =
    status === 'critical' || percent >= 90
      ? 'bg-aws-danger'
      : status === 'warning' || percent >= 70
        ? 'bg-aws-warning'
        : 'bg-aws-blue';

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="font-medium text-aws-navy">{label}</span>
        {showValue && (
          <span className={`font-semibold ${getStatusColor(status)}`}>
            {typeof value === 'number' ? value.toFixed(1) : value}
            {unit}
          </span>
        )}
      </div>
      <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full transition-all duration-500 ${barColor}`}
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}
