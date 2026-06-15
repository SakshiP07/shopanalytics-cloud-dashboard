# ShopAnalytics Cloud Dashboard

A simple, clean React dashboard for a college AWS case study project.

## Pages

| Page | What it shows |
|------|---------------|
| **Dashboard** | Stores, Orders, Customers, Revenue (₹), AWS status cards, revenue chart |
| **Infrastructure** | EC2, RDS, S3, VPC, IAM role cards |
| **Monitoring** | CPU, Memory, Disk, Network progress bars |
| **Pricing** | EC2, RDS, S3, CloudWatch costs in ₹ |

## Run

```bash
# Terminal 1 — Backend
cd backend && npm run dev

# Terminal 2 — Frontend
cd frontend && npm run dev
```

Open **http://localhost:5173**

## Login

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@shopanalytics.com | Admin@123 |
| Manager | manager@shopanalytics.com | Manager@123 |
| Staff | staff@shopanalytics.com | Staff@123 |

## Viva Talking Points

- **EC2** — hosts the Node.js backend application
- **RDS** — MySQL database stores users, resources, metrics
- **S3** — stores retail data lake and backups
- **VPC** — isolates public/private subnets for security
- **CloudWatch** — monitors CPU, memory, disk, network
- **IAM Roles** — Admin, Manager, Staff access control

All dashboard data is in `src/data/dummyData.js` — easy to explain and modify.
