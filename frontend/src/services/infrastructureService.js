import api from './api';

export async function getSummary() {
  const { data } = await api.get('/infrastructure/summary');
  return data.data;
}

export async function getEC2Instances() {
  const { data } = await api.get('/infrastructure/ec2');
  return data.data;
}

export async function getRDSInstances() {
  const { data } = await api.get('/infrastructure/rds');
  return data.data;
}

export async function getS3Buckets() {
  const { data } = await api.get('/infrastructure/s3');
  return data.data;
}

export async function getVPCDetails() {
  const { data } = await api.get('/infrastructure/vpc');
  return data.data;
}

export async function getCloudWatchDetails() {
  const { data } = await api.get('/infrastructure/cloudwatch');
  return data.data;
}
