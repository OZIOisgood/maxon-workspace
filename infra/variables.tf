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

variable "zap_api_image" {
  description = "Docker image for the ZAP API"
  type        = string
}
