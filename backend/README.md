# ShopAnalytics Retail Intelligence Cloud

Backend API for a college AWS case study demonstrating cloud concepts including EC2 deployment, RDS integration, monitoring, reporting, role-based access control, and cloud resource management.

## Tech Stack

- **Node.js** + **Express.js**
- **MySQL** (simulates AWS RDS)
- **JWT** authentication
- **bcrypt** password hashing
- **Docker** + **Docker Compose**

## Project Structure

```
backend/
├── database/
│   ├── schema.sql          # MySQL schema
│   └── seed.sql            # Sample AWS resource data
├── src/
│   ├── config/             # DB & environment config
│   ├── controllers/        # HTTP request handlers
│   ├── middleware/         # Auth, RBAC, error handling
│   ├── models/             # Database queries
│   ├── routes/             # API route definitions
│   ├── services/           # Business logic
│   ├── scripts/initDb.js   # DB initialization script
│   └── server.js           # Application entry point
├── Dockerfile
├── docker-compose.yml
└── README.md
```

## Quick Start (Local — no Docker required)

### Prerequisites

- Node.js 18+
- MySQL or MariaDB (Homebrew: `brew install mariadb && brew services start mariadb`)

### Setup

```bash
cd backend
cp .env.example .env
npm install
```

Create the database and user (run once; use your local MySQL admin account):

```bash
mysql -u <your-mysql-user> -e "
CREATE DATABASE IF NOT EXISTS shopanalytics_cloud;
CREATE USER IF NOT EXISTS 'shopanalytics'@'localhost' IDENTIFIED BY 'shopanalytics_pass';
GRANT ALL PRIVILEGES ON shopanalytics_cloud.* TO 'shopanalytics'@'localhost';
FLUSH PRIVILEGES;
"
```

Initialize schema + seed data, then start the server:

```bash
npm run db:init
npm run dev
```

API available at: `http://localhost:3000`

## Quick Start (Docker)

Requires [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed.

```bash
cd backend
docker compose up --build
```

## Default Users

| Username | Email | Password | Role |
|----------|-------|----------|------|
| admin | admin@shopanalytics.com | Admin@123 | Admin |
| manager | manager@shopanalytics.com | Manager@123 | Manager |
| staff | staff@shopanalytics.com | Staff@123 | Staff |

## Role-Based Access Control

| Permission | Admin | Manager | Staff |
|------------|:-----:|:-------:|:-----:|
| Infrastructure APIs | Yes | Yes | No |
| Monitoring APIs | Yes | Yes | Yes |
| Reports APIs | Yes | Yes | Yes |
| Pricing APIs | Yes | Yes | No |
| Create Users (Admin) | Yes | No | No |

## API Endpoints

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/api/auth/login` | No | Login and receive JWT |
| POST | `/api/auth/register` | No | Register as Staff |
| POST | `/api/auth/register/user` | Admin | Create user with any role |
| GET | `/api/auth/me` | Yes | Get current user profile |

### Infrastructure (simulated AWS resources)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/infrastructure/summary` | Resource overview |
| GET | `/api/infrastructure/ec2` | EC2 instances |
| GET | `/api/infrastructure/ec2/:id` | Single EC2 instance |
| GET | `/api/infrastructure/rds` | RDS databases |
| GET | `/api/infrastructure/s3` | S3 buckets |
| GET | `/api/infrastructure/vpc` | VPC details |
| GET | `/api/infrastructure/cloudwatch` | CloudWatch config |

### Monitoring

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/monitoring/summary` | Full monitoring overview |
| GET | `/api/monitoring/cpu` | CPU usage metrics |
| GET | `/api/monitoring/memory` | Memory usage metrics |
| GET | `/api/monitoring/disk` | Disk usage metrics |
| GET | `/api/monitoring/network` | Network usage metrics |
| GET | `/api/monitoring/status` | Server health status |

### Reports

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/reports` | All reports list |
| GET | `/api/reports/monthly` | Monthly operations report |
| GET | `/api/reports/revenue` | Revenue analytics report |
| GET | `/api/reports/infrastructure` | Infrastructure health report |
| GET | `/api/reports/backup` | Backup & recovery report |

### Pricing

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/pricing` | All pricing with totals |
| GET | `/api/pricing/summary` | Monthly & annual cost summary |
| GET | `/api/pricing/ec2` | EC2 cost estimates |
| GET | `/api/pricing/rds` | RDS cost estimates |
| GET | `/api/pricing/s3` | S3 cost estimates |
| GET | `/api/pricing/cloudwatch` | CloudWatch cost estimates |
| GET | `/api/pricing/data-transfer` | Data transfer cost estimates |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | API health status |

## Example Usage

### Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@shopanalytics.com","password":"Admin@123"}'
```

### Get EC2 Instances

```bash
curl http://localhost:3000/api/infrastructure/ec2 \
  -H "Authorization: Bearer <your_jwt_token>"
```

### Get Pricing Summary

```bash
curl http://localhost:3000/api/pricing/summary \
  -H "Authorization: Bearer <your_jwt_token>"
```

## Database Tables

- `roles` — RBAC role definitions
- `users` — User accounts with role assignment
- `infrastructure_resources` — Simulated EC2, RDS, S3, VPC, CloudWatch
- `monitoring_metrics` — CPU, memory, disk, network, status metrics
- `reports` — Monthly, revenue, infrastructure, backup reports
- `pricing_estimations` — AWS cost estimates by service

## Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `PORT` | Server port | `3000` |
| `DB_HOST` | MySQL host | `localhost` |
| `DB_PORT` | MySQL port | `3306` |
| `DB_USER` | MySQL user | `shopanalytics` |
| `DB_PASSWORD` | MySQL password | `shopanalytics_pass` |
| `DB_NAME` | Database name | `shopanalytics_cloud` |
| `JWT_SECRET` | JWT signing secret | — |
| `JWT_EXPIRES_IN` | Token expiry | `24h` |
| `CORS_ORIGIN` | Allowed CORS origin | `*` |

## AWS Case Study Mapping

| AWS Service | Simulated By |
|-------------|--------------|
| EC2 | `infrastructure_resources` (EC2 type) |
| RDS | MySQL database + RDS resource records |
| S3 | `infrastructure_resources` (S3 type) |
| VPC | `infrastructure_resources` (VPC type) |
| CloudWatch | `monitoring_metrics` + CloudWatch resources |
| IAM/RBAC | JWT + roles middleware |

## License

MIT
