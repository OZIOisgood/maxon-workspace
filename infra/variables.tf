/* --------------------------------- GCP --------------------------------- */

variable "project_id" {
  description = "GCP Project ID"
  type        = string
}

variable "region" {
  description = "GCP Region"
  type        = string
}

variable "credentials" {
  description = "Path to GCP credentials file"
  type        = string
}

/* --------------------------------- BACKEND HTTP --------------------------------- */

variable "backend_http_address" {
  description = "HTTP backend address"
  type        = string
}

variable "backend_http_lock_address" {
  description = "HTTP backend lock address"
  type        = string
}

variable "backend_http_unlock_address" {
  description = "HTTP backend unlock address"
  type        = string
}

variable "backend_http_username" {
  description = "HTTP backend username"
  type        = string
}

variable "backend_http_password" {
  description = "HTTP backend password"
  type        = string
}

variable "backend_http_lock_method" {
  description = "HTTP backend lock method"
  type        = string
  default     = "POST"
}

variable "backend_http_unlock_method" {
  description = "HTTP backend unlock method"
  type        = string
  default     = "DELETE"
}

variable "backend_http_retry_wait_min" {
  description = "HTTP backend retry wait minimum time in seconds"
  type        = number
  default     = 5
}

/* --------------------------------- ZAP API --------------------------------- */

variable "zap_api_name" {
  description = "Name for the ZAP API"
  type        = string
  default     = "zap-api"
}

variable "zap_api_domain" {
  description = "Domain for the ZAP API"
  type        = string
  default     = "api.zap.m4xon.com"
}

variable "zap_api_port" {
  description = "Port for the ZAP API"
  type        = number
  default     = 8080
}

variable "zap_db_url" {
  description = "Database url for the ZAP API"
  type        = string
}

variable "zap_api_image" {
  description = "Docker image for the ZAP API"
  type        = string
}

variable "zap_api_auth_jwt_secret" {
  description = "JWT token for the ZAP API"
  type        = string
}

/* --------------------------------- ZAP MINI APP --------------------------------- */

variable "zap_mini_app_name" {
  description = "Name for the ZAP MINI APP"
  type        = string
  default     = "zap-mini-app"
}

variable "zap_mini_app_domain" {
  description = "Domain for the ZAP MINI APP"
  type        = string
  default     = "mini-app.zap.m4xon.com"
}

variable "zap_mini_app_port" {
  description = "Port for the ZAP MINI APP"
  type        = number
  default     = 8080
}

variable "zap_mini_app_image" {
  description = "Docker image for the ZAP MINI APP"
  type        = string
}