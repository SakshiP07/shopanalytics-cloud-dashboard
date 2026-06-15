import { monitoring } from '../data/dummyData';

function ProgressBar({ label, value, unit }) {
  const color = value >= 80 ? 'bg-red-500' : value >= 60 ? 'bg-amber-500' : 'bg-blue-500';

  return (
    <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-sm font-semibold text-gray-800">{label}</span>
        <span className="text-lg font-bold text-gray-800">{value}{unit}</span>
      </div>
      <div className="h-3 w-full overflow-hidden rounded-full bg-gray-100">
        <div
          className={`h-full rounded-full transition-all ${color}`}
          style={{ width: `${value}%` }}
        />
      </div>
      <p className="mt-2 text-xs text-gray-400">
        {value < 60 ? 'Normal' : value < 80 ? 'Moderate' : 'High usage'}
      </p>
    </div>
  );
}

export default function Monitoring() {
  const metrics = Object.values(monitoring);

  return (
    <div className="space-y-6">
      <p className="text-sm text-gray-500">
        Metrics from CloudWatch dashboard — <span className="font-medium text-orange-600">ShopAnalytics-Monitoring</span>
      </p>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {metrics.map((m) => (
          <ProgressBar key={m.label} label={m.label} value={m.value} unit={m.unit} />
        ))}
      </div>
    </div>
  );
}
