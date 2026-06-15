import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { revenueTrend } from '../../data/dummyData';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

export default function RevenueChart() {
  const data = {
    labels: revenueTrend.labels,
    datasets: [
      {
        label: 'Revenue (₹)',
        data: revenueTrend.values,
        borderColor: '#f97316',
        backgroundColor: 'rgba(249, 115, 22, 0.08)',
        fill: true,
        tension: 0.3,
        pointRadius: 4,
        pointBackgroundColor: '#f97316',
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
          label: (ctx) => `₹${(ctx.parsed.y / 10000000).toFixed(2)} Cr`,
        },
      },
    },
    scales: {
      y: {
        grid: { color: '#f3f4f6' },
        ticks: {
          color: '#9ca3af',
          callback: (v) => `₹${(v / 10000000).toFixed(1)}Cr`,
        },
      },
      x: {
        grid: { display: false },
        ticks: { color: '#9ca3af' },
      },
    },
  };

  return (
    <div className="h-56">
      <Line data={data} options={options} />
    </div>
  );
}
