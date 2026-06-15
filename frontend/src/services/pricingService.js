import api from './api';

export async function getPricingSummary() {
  const { data } = await api.get('/pricing/summary');
  return data.data;
}

export async function getAllPricing() {
  const { data } = await api.get('/pricing');
  return data.data;
}
