// College AWS exam — service names match AWS Console setup for viva

export const businessKPIs = {
  totalStores: 24,
  totalOrders: 45820,
  totalCustomers: 12500,
  revenue: 23600000, // ₹2.36 Cr
};

export const awsStatus = {
  ec2: {
    label: 'EC2',
    name: 'shopanalytics-server',
    status: 'Running',
    detail: 'shopanalytics-server · t2.micro · Ubuntu 24.04',
    healthy: true,
  },
  rds: {
    label: 'RDS',
    name: 'shopanalyticsdb',
    status: 'Available',
    detail: 'shopanalyticsdb · MySQL · Free Tier',
    healthy: true,
  },
  s3: {
    label: 'S3',
    name: 'shopanalytics-reports',
    status: 'Active',
    detail: 'shopanalytics-reports · Reports & Backups',
    healthy: true,
  },
  cloudwatch: {
    label: 'CloudWatch',
    name: 'ShopAnalytics-Monitoring',
    status: 'Active',
    detail: 'ShopAnalytics-Monitoring · CPU & Network',
    healthy: true,
  },
};

export const revenueTrend = {
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  values: [17500000, 18200000, 19100000, 20800000, 22100000, 23600000],
};

export const infrastructure = {
  ec2: {
    title: 'EC2 — Elastic Compute Cloud',
    name: 'shopanalytics-server',
    ami: 'Ubuntu Server 24.04 LTS',
    type: 't2.micro',
    keyPair: 'shopanalytics-key',
    network: 'SSH · HTTP · HTTPS',
    status: 'Running',
  },
  rds: {
    title: 'RDS — Relational Database Service',
    name: 'shopanalyticsdb',
    engine: 'MySQL',
    username: 'admin',
    tier: 'Free Tier',
    status: 'Available',
  },
  s3: {
    title: 'S3 — Simple Storage Service',
    name: 'shopanalytics-reports',
    purpose: 'Reports, backups & documents',
    status: 'Active',
  },
  cloudwatch: {
    title: 'CloudWatch — Monitoring',
    dashboard: 'ShopAnalytics-Monitoring',
    widgets: 'CPU Utilization · Network In · Network Out',
    status: 'Active',
  },
  vpc: {
    title: 'VPC — Virtual Private Cloud',
    name: 'shopanalytics-vpc',
    publicSubnet: '1 Public Subnet',
    privateSubnet: '1 Private Subnet',
    status: 'Available',
  },
  iam: {
    groups: [
      { name: 'Admin', access: 'Full access to all AWS resources' },
      { name: 'Manager', access: 'View infrastructure, monitoring & reports' },
      { name: 'Staff', access: 'View monitoring dashboard only' },
    ],
    users: [
      { username: 'admin-user', group: 'Admin' },
      { username: 'manager-user', group: 'Manager' },
      { username: 'staff-user', group: 'Staff' },
    ],
  },
};

export const monitoring = {
  cpu: { label: 'CPU Utilization', value: 46, unit: '%' },
  memory: { label: 'Memory Usage', value: 58, unit: '%' },
  disk: { label: 'Disk Usage', value: 42, unit: '%' },
  network: { label: 'Network Traffic', value: 35, unit: '%' },
};

export const pricing = {
  services: [
    { name: 'EC2', monthly: 0, annual: 0, detail: 'shopanalytics-server · t2.micro · Free Tier' },
    { name: 'RDS', monthly: 0, annual: 0, detail: 'shopanalyticsdb · MySQL · Free Tier' },
    { name: 'S3', monthly: 415, annual: 4980, detail: 'shopanalytics-reports · 5 GB storage' },
    { name: 'CloudWatch', monthly: 830, annual: 9960, detail: 'ShopAnalytics-Monitoring dashboard' },
  ],
  get totalMonthly() {
    return this.services.reduce((sum, s) => sum + s.monthly, 0);
  },
  get totalAnnual() {
    return this.services.reduce((sum, s) => sum + s.annual, 0);
  },
};
