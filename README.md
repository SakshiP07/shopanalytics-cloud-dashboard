# ShopAnalytics Cloud Dashboard

A college AWS case study project — a centralized cloud infrastructure management dashboard for a retail analytics company. It demonstrates how AWS services work together to host, store, monitor, and secure a web application.

---

## What This Project Does

**ShopAnalytics Cloud Dashboard** gives administrators a single place to:

- View business metrics (stores, orders, customers, revenue)
- Monitor AWS infrastructure status (EC2, RDS, S3, CloudWatch)
- Track resource utilization (CPU, memory, disk, network)
- Estimate cloud costs in Indian Rupees (₹)
- Manage role-based access (Admin, Manager, Staff)

---

## Architecture

```text
User (Browser)
      ↓
ShopAnalytics Dashboard  (React Frontend)
      ↓
EC2 Server               (Node.js + Express Backend)
      ↓
RDS Database             (MySQL — stores users, metrics, reports)

Reports & Backups   →    S3 Storage
Monitoring          →    CloudWatch
Access Control      →    IAM
Networking          →    VPC
```

```mermaid
flowchart TD
    User[User Browser] --> FE[React Dashboard]
    FE --> EC2[EC2 - shopanalytics-server]
    EC2 --> RDS[RDS - shopanalyticsdb]
    EC2 --> S3[S3 - shopanalytics-reports]
    EC2 --> CW[CloudWatch - ShopAnalytics-Monitoring]
    EC2 --> IAM[IAM - Admin / Manager / Staff]
    EC2 --> VPC[VPC - shopanalytics-vpc]
```

---

## AWS Services Used

| AWS Service | Resource Name | Purpose |
|-------------|---------------|---------|
| **EC2** | `shopanalytics-server` | Hosts the backend API (t2.micro, Ubuntu 24.04) |
| **RDS** | `shopanalyticsdb` | MySQL database for application data |
| **S3** | `shopanalytics-reports` | Stores reports, backups, and documents |
| **CloudWatch** | `ShopAnalytics-Monitoring` | Monitors CPU, network, and resource health |
| **IAM** | Admin, Manager, Staff | Role-based access control for users |
| **VPC** | `shopanalytics-vpc` | Secure networking with public & private subnets |

---

## Tech Stack

| Layer | Technologies |
|-------|-------------|
| **Frontend** | React, Vite, Tailwind CSS, Chart.js, React Router |
| **Backend** | Node.js, Express.js, JWT, bcrypt |
| **Database** | MySQL (simulates AWS RDS) |
| **DevOps** | Docker, Docker Compose (optional) |

---

## Project Structure

```text
ShopAnalytics Cloud Dashboard/
├── backend/                 # Node.js + Express API
│   ├── database/            # MySQL schema & seed data
│   ├── src/
│   │   ├── config/          # Database & env config
│   │   ├── controllers/     # API handlers
│   │   ├── middleware/      # Auth, RBAC, errors
│   │   ├── models/          # Database queries
│   │   ├── routes/          # REST API routes
│   │   ├── services/        # Business logic
│   │   └── server.js        # Entry point
│   ├── Dockerfile
│   └── docker-compose.yml
│
├── frontend/                # React dashboard UI
│   ├── src/
│   │   ├── components/      # Layout, UI, charts
│   │   ├── pages/           # Dashboard, Infrastructure, Monitoring, Pricing
│   │   ├── data/            # Dummy data for college demo
│   │   ├── services/        # API integration
│   │   └── context/         # Auth state
│   └── public/
│
└── README.md                # This file
```

---

## Getting Started

### Prerequisites

- **Node.js** 18+
- **MySQL** or **MariaDB** (for backend database)

### Step 1 — Setup Database

```bash
mysql -u <your-user> -e "
CREATE DATABASE IF NOT EXISTS shopanalytics_cloud;
CREATE USER IF NOT EXISTS 'shopanalytics'@'localhost' IDENTIFIED BY 'shopanalytics_pass';
GRANT ALL PRIVILEGES ON shopanalytics_cloud.* TO 'shopanalytics'@'localhost';
FLUSH PRIVILEGES;
"
```

### Step 2 — Start Backend

```bash
cd backend
cp .env.example .env
npm install
npm run db:init      # First time only — creates tables & seed data
npm run dev          # Runs on http://localhost:3000
```

### Step 3 — Start Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev          # Runs on http://localhost:5173
```

### Step 4 — Open Dashboard

Go to **http://localhost:5173** and log in.

---

## Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@shopanalytics.com | Admin@123 |
| Manager | manager@shopanalytics.com | Manager@123 |
| Staff | staff@shopanalytics.com | Staff@123 |

---

## Dashboard Pages

| Page | Description |
|------|-------------|
| **Dashboard** | Business KPIs, AWS resource status cards, monthly revenue chart |
| **Infrastructure** | EC2, RDS, S3, CloudWatch, VPC, and IAM details |
| **Monitoring** | CPU, memory, disk, and network usage (progress bars) |
| **Pricing** | Estimated AWS costs in ₹ (monthly & annual) |

---

## API Endpoints (Backend)

| Category | Endpoints |
|----------|-----------|
| **Auth** | `POST /api/auth/login`, `GET /api/auth/me` |
| **Infrastructure** | `GET /api/infrastructure/ec2`, `/rds`, `/s3`, `/vpc`, `/cloudwatch` |
| **Monitoring** | `GET /api/monitoring/cpu`, `/memory`, `/disk`, `/network`, `/status` |
| **Reports** | `GET /api/reports/monthly`, `/revenue`, `/infrastructure`, `/backup` |
| **Pricing** | `GET /api/pricing/summary`, `/ec2`, `/rds`, `/s3`, `/cloudwatch` |

---

## 1-Minute Viva Answer

> ShopAnalytics Cloud Dashboard is a centralized AWS infrastructure management platform for a retail analytics company. **EC2** hosts the application server, **RDS** stores application data in MySQL, **S3** stores reports and backups, **CloudWatch** provides real-time monitoring of CPU and network metrics, **IAM** manages user permissions through Admin, Manager, and Staff roles, and **VPC** ensures secure networking with public and private subnets. The dashboard gives administrators a single interface to view infrastructure status, monitoring metrics, and cloud cost estimates.

---

## How AWS Services Connect

```text
User
  ↓
ShopAnalytics Dashboard (React)
  ↓
EC2 Server (shopanalytics-server)
  ↓
RDS Database (shopanalyticsdb)

Reports        →  S3 (shopanalytics-reports)
Monitoring     →  CloudWatch (ShopAnalytics-Monitoring)
Access Control →  IAM (Admin / Manager / Staff)
Networking     →  VPC (shopanalytics-vpc)
```

---

## Docker (Optional)

If Docker Desktop is installed:

```bash
cd backend
docker compose up --build
```

This starts both MySQL and the API automatically.

---

## License

MIT — College Project
