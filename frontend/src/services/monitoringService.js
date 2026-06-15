import api from './api';

export async function getSummary() {
  const { data } = await api.get('/monitoring/summary');
  return data.data;
}

export async function getCpuUsage() {
  const { data } = await api.get('/monitoring/cpu');
  return data.data;
}

export async function getMemoryUsage() {
  const { data } = await api.get('/monitoring/memory');
  return data.data;
}

export async function getDiskUsage() {
  const { data } = await api.get('/monitoring/disk');
  return data.data;
}

export async function getNetworkUsage() {
  const { data } = await api.get('/monitoring/network');
  return data.data;
}

export async function getServerStatus() {
  const { data } = await api.get('/monitoring/status');
  return data.data;
}
