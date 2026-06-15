-- ShopAnalytics Retail Intelligence Cloud - MySQL Schema
-- Simulates AWS cloud resources for college case study

CREATE DATABASE IF NOT EXISTS shopanalytics_cloud
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE shopanalytics_cloud;

-- Roles for RBAC
CREATE TABLE IF NOT EXISTS roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  description VARCHAR(255) NOT NULL,
  permissions JSON NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Users with role assignment
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(100) NOT NULL UNIQUE,
  email VARCHAR(150) NOT NULL UNIQUE,
  password_hash VARCHAR(255) NOT NULL,
  role_id INT NOT NULL,
  is_active TINYINT(1) DEFAULT 1,
  last_login TIMESTAMP NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id) ON DELETE RESTRICT
);

-- Simulated AWS infrastructure resources
CREATE TABLE IF NOT EXISTS infrastructure_resources (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resource_type ENUM('EC2', 'RDS', 'S3', 'VPC', 'CloudWatch') NOT NULL,
  resource_id VARCHAR(100) NOT NULL,
  name VARCHAR(150) NOT NULL,
  region VARCHAR(50) NOT NULL DEFAULT 'us-east-1',
  status VARCHAR(50) NOT NULL DEFAULT 'running',
  instance_type VARCHAR(50) NULL,
  storage_gb DECIMAL(10,2) NULL,
  details JSON NOT NULL,
  monthly_cost DECIMAL(10,2) DEFAULT 0.00,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_resource_type (resource_type),
  INDEX idx_status (status)
);

-- Monitoring metrics for cloud resources
CREATE TABLE IF NOT EXISTS monitoring_metrics (
  id INT AUTO_INCREMENT PRIMARY KEY,
  resource_id INT NOT NULL,
  metric_type ENUM('cpu', 'memory', 'disk', 'network', 'status') NOT NULL,
  metric_value DECIMAL(10,2) NOT NULL,
  unit VARCHAR(20) NOT NULL,
  threshold_warning DECIMAL(10,2) NULL,
  threshold_critical DECIMAL(10,2) NULL,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (resource_id) REFERENCES infrastructure_resources(id) ON DELETE CASCADE,
  INDEX idx_metric_type (metric_type),
  INDEX idx_recorded_at (recorded_at)
);

-- Generated reports
CREATE TABLE IF NOT EXISTS reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  report_type ENUM('monthly', 'revenue', 'infrastructure', 'backup') NOT NULL,
  title VARCHAR(200) NOT NULL,
  period_start DATE NOT NULL,
  period_end DATE NOT NULL,
  summary TEXT NULL,
  data JSON NOT NULL,
  generated_by INT NULL,
  generated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (generated_by) REFERENCES users(id) ON DELETE SET NULL,
  INDEX idx_report_type (report_type)
);

-- AWS pricing estimations
CREATE TABLE IF NOT EXISTS pricing_estimations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  service_type ENUM('EC2', 'RDS', 'S3', 'CloudWatch', 'DataTransfer') NOT NULL,
  resource_name VARCHAR(150) NOT NULL,
  usage_description VARCHAR(255) NOT NULL,
  monthly_cost DECIMAL(10,2) NOT NULL,
  annual_cost DECIMAL(10,2) NOT NULL,
  currency VARCHAR(10) DEFAULT 'USD',
  details JSON NOT NULL,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  INDEX idx_service_type (service_type)
);
