import { Doughnut } from 'react-chartjs-2';

export default function SalesDistributionChart({ data }) {
  const chartData = {
    labels: data?.labels || ['North America', 'Europe', 'Asia Pacific', 'Latin America'],
    datasets: [
      {
        data: data?.values || [42, 28, 22, 8],
        backgroundColor: ['#ff9900', '#0073bb', '#1d8102', '#7b68ee'],
        borderWidth: 2,
        borderColor: '#ffffff',
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    cutout: '65%',
    plugins: {
      legend: {
        position: 'right',
        labels: { boxWidth: 12, padding: 16, color: '#232f3e', font: { size: 12 } },
      },
      tooltip: {
        callbacks: {
          label: (ctx) => `${ctx.label}: ${ctx.parsed}%`,
        },
      },
    },
  };

  return (
    <div className="h-64">
      <Doughnut data={chartData} options={options} />
    </div>
  );
}
