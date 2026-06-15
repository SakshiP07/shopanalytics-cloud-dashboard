-- ShopAnalytics Retail Intelligence Cloud - Seed Data

USE shopanalytics_cloud;

-- Roles and users are seeded by src/scripts/initDb.js before this file runs

-- EC2 Instances
INSERT INTO infrastructure_resources (resource_type, resource_id, name, region, status, instance_type, storage_gb, details, monthly_cost) VALUES
('EC2', 'i-0a1b2c3d4e5f6789a', 'shopanalytics-web-server', 'us-east-1', 'running', 't3.medium', 30.00,
 '{"ami":"ami-0c55b159cbfafe1f0","public_ip":"54.210.45.12","private_ip":"10.0.1.15","vpc_id":"vpc-0abc123","security_groups":["sg-web-tier"],"tags":{"Environment":"Production","Project":"ShopAnalytics"}}', 35.04),
('EC2', 'i-0b2c3d4e5f6789ab', 'shopanalytics-api-server', 'us-east-1', 'running', 't3.large', 50.00,
 '{"ami":"ami-0c55b159cbfafe1f0","public_ip":"54.210.45.13","private_ip":"10.0.1.16","vpc_id":"vpc-0abc123","security_groups":["sg-api-tier"],"tags":{"Environment":"Production","Project":"ShopAnalytics"}}', 60.74),
('EC2', 'i-0c3d4e5f6789abcd', 'shopanalytics-worker', 'us-west-2', 'stopped', 't3.small', 20.00,
 '{"ami":"ami-0d1cd67c26f5fca19","public_ip":null,"private_ip":"10.1.2.8","vpc_id":"vpc-0def456","security_groups":["sg-worker"],"tags":{"Environment":"Staging","Project":"ShopAnalytics"}}', 0.00);

-- RDS Databases
INSERT INTO infrastructure_resources (resource_type, resource_id, name, region, status, instance_type, storage_gb, details, monthly_cost) VALUES
('RDS', 'db-shopanalytics-prod', 'shopanalytics-mysql-primary', 'us-east-1', 'available', 'db.t3.medium', 100.00,
 '{"engine":"mysql","engine_version":"8.0.35","multi_az":true,"endpoint":"shopanalytics-mysql.abc123.us-east-1.rds.amazonaws.com","port":3306,"backup_retention_days":7,"encrypted":true}', 142.50),
('RDS', 'db-shopanalytics-replica', 'shopanalytics-mysql-replica', 'us-east-1', 'available', 'db.t3.small', 100.00,
 '{"engine":"mysql","engine_version":"8.0.35","multi_az":false,"endpoint":"shopanalytics-replica.abc123.us-east-1.rds.amazonaws.com","port":3306,"read_replica":true,"encrypted":true}', 52.56);

-- S3 Buckets
INSERT INTO infrastructure_resources (resource_type, resource_id, name, region, status, storage_gb, details, monthly_cost) VALUES
('S3', 'shopanalytics-data-lake', 'shopanalytics-retail-data-lake', 'us-east-1', 'active', 512.00,
 '{"storage_class":"STANDARD","versioning":true,"encryption":"AES-256","objects_count":45230,"lifecycle_policy":"transition_to_ia_after_90_days"}', 11.78),
('S3', 'shopanalytics-backups', 'shopanalytics-backup-archive', 'us-east-1', 'active', 2048.00,
 '{"storage_class":"GLACIER","versioning":true,"encryption":"AES-256","objects_count":12890,"lifecycle_policy":"retain_7_years"}', 8.40),
('S3', 'shopanalytics-assets', 'shopanalytics-static-assets', 'us-east-1', 'active', 85.00,
 '{"storage_class":"STANDARD","versioning":false,"encryption":"AES-256","objects_count":3420,"cdn_enabled":true}', 1.95);

-- VPC Resources
INSERT INTO infrastructure_resources (resource_type, resource_id, name, region, status, details, monthly_cost) VALUES
('VPC', 'vpc-0abc123', 'shopanalytics-production-vpc', 'us-east-1', 'available',
 '{"cidr_block":"10.0.0.0/16","subnets":{"public":["10.0.1.0/24","10.0.2.0/24"],"private":["10.0.10.0/24","10.0.11.0/24"]},"nat_gateways":2,"internet_gateway":true,"dns_hostnames":true}', 64.80),
('VPC', 'vpc-0def456', 'shopanalytics-staging-vpc', 'us-west-2', 'available',
 '{"cidr_block":"10.1.0.0/16","subnets":{"public":["10.1.1.0/24"],"private":["10.1.10.0/24"]},"nat_gateways":1,"internet_gateway":true,"dns_hostnames":true}', 32.40);

-- CloudWatch
INSERT INTO infrastructure_resources (resource_type, resource_id, name, region, status, details, monthly_cost) VALUES
('CloudWatch', 'cw-shopanalytics-alarms', 'shopanalytics-production-alarms', 'us-east-1', 'active',
 '{"alarms_count":24,"dashboards_count":5,"log_groups":["/aws/ec2/shopanalytics","/aws/rds/shopanalytics","/aws/lambda/shopanalytics"],"metrics_retention_days":15}', 18.50),
('CloudWatch', 'cw-shopanalytics-logs', 'shopanalytics-centralized-logs', 'us-east-1', 'active',
 '{"alarms_count":8,"dashboards_count":2,"log_groups":["/shopanalytics/application","/shopanalytics/access"],"metrics_retention_days":30,"ingested_gb_per_month":45}', 22.30);

-- Monitoring metrics (latest readings)
INSERT INTO monitoring_metrics (resource_id, metric_type, metric_value, unit, threshold_warning, threshold_critical) VALUES
-- Web server (resource_id=1)
(1, 'cpu', 42.50, 'percent', 70.00, 90.00),
(1, 'memory', 58.30, 'percent', 75.00, 90.00),
(1, 'disk', 35.20, 'percent', 80.00, 95.00),
(1, 'network', 125.40, 'Mbps', 500.00, 800.00),
(1, 'status', 1.00, 'healthy', NULL, NULL),
-- API server (resource_id=2)
(2, 'cpu', 67.80, 'percent', 70.00, 90.00),
(2, 'memory', 72.10, 'percent', 75.00, 90.00),
(2, 'disk', 48.60, 'percent', 80.00, 95.00),
(2, 'network', 340.20, 'Mbps', 500.00, 800.00),
(2, 'status', 1.00, 'healthy', NULL, NULL),
-- RDS primary (resource_id=4)
(4, 'cpu', 28.40, 'percent', 70.00, 90.00),
(4, 'memory', 45.60, 'percent', 75.00, 90.00),
(4, 'disk', 62.30, 'percent', 80.00, 95.00),
(4, 'network', 85.70, 'Mbps', 500.00, 800.00),
(4, 'status', 1.00, 'healthy', NULL, NULL);

-- Reports
INSERT INTO reports (report_type, title, period_start, period_end, summary, data, generated_by) VALUES
('monthly', 'June 2026 Monthly Operations Report', '2026-06-01', '2026-06-30',
 'Overall system health is stable with 99.7% uptime across production resources.',
 '{"uptime_percent":99.7,"incidents":2,"resolved_incidents":2,"avg_response_time_ms":145,"total_api_requests":2845000,"active_users":342}', 1),
('revenue', 'Q2 2026 Revenue Analytics Report', '2026-04-01', '2026-06-30',
 'Retail revenue grew 12.4% quarter-over-quarter driven by online channel expansion.',
 '{"total_revenue":2847500.00,"online_revenue":1923400.00,"in_store_revenue":924100.00,"growth_percent":12.4,"top_category":"Electronics","transactions":45820}', 2),
('infrastructure', 'June 2026 Infrastructure Health Report', '2026-06-01', '2026-06-30',
 'All critical infrastructure components are within acceptable performance thresholds.',
 '{"ec2_instances":3,"rds_instances":2,"s3_buckets":3,"avg_cpu":46.2,"avg_memory":58.7,"backup_success_rate":100,"security_alerts":0}', 2),
('backup', 'June 2026 Backup & Recovery Report', '2026-06-01', '2026-06-30',
 'All scheduled backups completed successfully with verified restore tests.',
 '{"total_backups":30,"successful_backups":30,"failed_backups":0,"total_backup_size_gb":485.6,"rds_snapshots":14,"s3_archive_gb":2048,"last_restore_test":"2026-06-10","rpo_hours":1,"rto_hours":4}', 1);

-- Pricing estimations
INSERT INTO pricing_estimations (service_type, resource_name, usage_description, monthly_cost, annual_cost, details) VALUES
('EC2', 'Production EC2 Fleet', '2x t3.medium + 1x t3.large (730 hrs/mo)', 95.78, 1149.36,
 '{"instances":[{"type":"t3.medium","count":1,"hours":730,"cost":35.04},{"type":"t3.large","count":1,"hours":730,"cost":60.74}],"reserved_savings_percent":0}'),
('RDS', 'MySQL RDS Cluster', 'db.t3.medium Multi-AZ + db.t3.small replica', 195.06, 2340.72,
 '{"primary":"db.t3.medium","replica":"db.t3.small","storage_gb":200,"backup_storage_gb":50,"multi_az":true}'),
('S3', 'Data Lake & Backups', '512 GB Standard + 2 TB Glacier + 85 GB assets', 22.13, 265.56,
 '{"standard_gb":597,"glacier_gb":2048,"requests_per_month":125000,"data_transfer_out_gb":45}'),
('CloudWatch', 'Monitoring & Logging', '24 alarms, 7 dashboards, 45 GB log ingestion', 40.80, 489.60,
 '{"alarms":24,"dashboards":7,"log_ingestion_gb":45,"custom_metrics":120}'),
('DataTransfer', 'Inter-Region & Internet', 'Outbound data transfer and NAT gateway usage', 48.50, 582.00,
 '{"internet_out_gb":120,"inter_region_gb":25,"nat_gateway_hours":1460,"vpc_endpoints":2}');
