export function formatINR(value) {
  if (value >= 10000000) {
    return `₹${(value / 10000000).toFixed(2)} Cr`;
  }
  if (value >= 100000) {
    return `₹${(value / 100000).toFixed(2)} L`;
  }
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(value ?? 0);
}

export function formatNumber(value) {
  return new Intl.NumberFormat('en-IN').format(value ?? 0);
}

export function getStatusStyle(status) {
  const s = (status || '').toLowerCase();
  if (['running', 'available', 'active'].includes(s)) {
    return 'bg-green-100 text-green-700';
  }
  if (['stopped', 'warning'].includes(s)) {
    return 'bg-amber-100 text-amber-700';
  }
  return 'bg-red-100 text-red-700';
}
