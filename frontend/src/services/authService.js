import api from './api';

const DEMO_CREDENTIALS = {
  Admin: { email: 'admin@shopanalytics.com', password: 'Admin@123' },
  Manager: { email: 'manager@shopanalytics.com', password: 'Manager@123' },
  Staff: { email: 'staff@shopanalytics.com', password: 'Staff@123' },
};

export function getDemoCredentials(role) {
  return DEMO_CREDENTIALS[role] || DEMO_CREDENTIALS.Staff;
}

export async function login(email, password) {
  const { data } = await api.post('/auth/login', { email, password });
  return data.data;
}

export async function getProfile() {
  const { data } = await api.get('/auth/me');
  return data.data;
}
