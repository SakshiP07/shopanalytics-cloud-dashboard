import api from './api';

export async function getAllReports() {
  const { data } = await api.get('/reports');
  return data.data;
}

export async function getMonthlyReport() {
  const { data } = await api.get('/reports/monthly');
  return data.data;
}

export async function getRevenueReport() {
  const { data } = await api.get('/reports/revenue');
  return data.data;
}

export async function getInfrastructureReport() {
  const { data } = await api.get('/reports/infrastructure');
  return data.data;
}

export async function getBackupReport() {
  const { data } = await api.get('/reports/backup');
  return data.data;
}
