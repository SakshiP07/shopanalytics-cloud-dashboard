import { Bar } from 'react-chartjs-2';

export default function MetricChart({ title, metrics, color = '#0073bb' }) {
  if (!metrics?.length) return null;

  const chartData = {
    labels: metrics.map((m) => m.resource_name || m.label),
    datasets: [
      {
        label: title,
        data: metrics.map((m) => m.value ?? m.metric_value),
        backgroundColor: metrics.map((m) => {
          if (m.status === 'critical') return '#d13212';
          if (m.status === 'warning') return '#f89256';
          return color;
        }),
        borderRadius: 4,
        maxBarThickness: 40,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.parsed.y.toFixed(1)}${metrics[0]?.unit === 'Mbps' ? ' Mbps' : '%'}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        max: metrics[0]?.unit === 'Mbps' ? undefined : 100,
        grid: { color: '#f0f0f0' },
        ticks: { color: '#879596' },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#879596', maxRotation: 45, font: { size: 11 } },
      },
    },
  };

  return (
    <div className="h-56">
      <Bar data={chartData} options={options} />
    </div>
  );
}
