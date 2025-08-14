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

/* --------------------------------- ALPHA API --------------------------------- */

variable "alpha_api_name" {
  description = "Name for the ALPHA API"
  type        = string
  default     = "alpha-api"
}

variable "alpha_api_domain" {
  description = "Domain for the ALPHA API"
  type        = string
  default     = "api.alpha.m4xon.com"
}

variable "alpha_api_port" {
  description = "Port for the ALPHA API"
  type        = number
  default     = 8080
}

variable "alpha_db_url" {
  description = "Database url for the ALPHA API"
  type        = string
}

variable "alpha_api_image" {
  description = "Docker image for the ALPHA API"
  type        = string
}

variable "alpha_api_auth_jwt_secret" {
  description = "JWT token for the ALPHA API"
  type        = string
}

/* --------------------------------- ALPHA  APP --------------------------------- */

variable "alpha_app_name" {
  description = "Name for the ALPHA  APP"
  type        = string
  default     = "alpha-app"
}

variable "alpha_app_domain" {
  description = "Domain for the ALPHA  APP"
  type        = string
  default     = "app.alpha.m4xon.com"
}

variable "alpha_app_port" {
  description = "Port for the ALPHA  APP"
  type        = number
  default     = 8080
}

variable "alpha_app_image" {
  description = "Docker image for the ALPHA  APP"
  type        = string
}

/* --------------------------------- BETA API --------------------------------- */

variable "beta_api_name" {
  description = "Name for the BETA API"
  type        = string
  default     = "beta-api"
}

variable "beta_api_domain" {
  description = "Domain for the BETA API"
  type        = string
  default     = "api.beta.m4xon.com"
}

variable "beta_api_port" {
  description = "Port for the BETA API"
  type        = number
  default     = 8080
}

variable "beta_db_url" {
  description = "Database url for the BETA API"
  type        = string
}

variable "beta_api_image" {
  description = "Docker image for the BETA API"
  type        = string
}

variable "beta_api_auth_jwt_secret" {
  description = "JWT token for the BETA API"
  type        = string
}

/* --------------------------------- BETA  APP --------------------------------- */

variable "beta_app_name" {
  description = "Name for the BETA  APP"
  type        = string
  default     = "beta-app"
}

variable "beta_app_domain" {
  description = "Domain for the BETA  APP"
  type        = string
  default     = "app.beta.m4xon.com"
}

variable "beta_app_port" {
  description = "Port for the BETA  APP"
  type        = number
  default     = 8080
}

variable "beta_app_image" {
  description = "Docker image for the BETA  APP"
  type        = string
}

/* --------------------------------- N8N --------------------------------- */

# variable "n8n_name" {
#   description = "Name for the N8N service"
#   type        = string
#   default     = "n8n"
# }
# 
# variable "n8n_domain" {
#   description = "Domain for the N8N service"
#   type        = string
#   default     = "n8n.m4xon.com"
# }
# 
# variable "n8n_port" {
#   description = "Port for the N8N service"
#   type        = number
#   default     = 8080
# }
# 
# variable "n8n_image" {
#   description = "Docker image for the N8N service"
#   type        = string
# }
# 
# variable "n8n_db_database" {
#   description = "Database name for N8N"
#   type        = string
# }
# 
# variable "n8n_db_host" {
#   description = "Database host for N8N"
#   type        = string
# }
# 
# variable "n8n_db_port" {
#   description = "Database port for N8N"
#   type        = number
#   default     = 5432
# }
# 
# variable "n8n_db_user" {
#   description = "Database user for N8N"
#   type        = string
# }
# 
# variable "n8n_db_schema" {
#   description = "Database schema for N8N"
#   type        = string
#   default     = "public"
# }
# 
# variable "n8n_db_password" {
#   description = "Database password for N8N"
#   type        = string
#   sensitive   = true
# }
# 
# variable "n8n_encryption_key" {
#   description = "Encryption key for N8N"
#   type        = string
# }
# 
# variable "n8n_webhook_url" {
#   description = "Webhook URL for N8N"
#   type        = string
#   default     = "https://n8n.m4xon.com"
# }
