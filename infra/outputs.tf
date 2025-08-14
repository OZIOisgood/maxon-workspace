/* --------------------------------- OUTPUTS --------------------------------- */

output "alpha_api_url" {
  description = "The URL of the deployed Alpha API service"
  value       = google_cloud_run_service.alpha-api.status[0].url
}

output "alpha_app_url" {
  description = "The URL of the deployed Alpha App service"
  value       = google_cloud_run_service.alpha-app.status[0].url
}

output "beta_api_url" {
  description = "The URL of the deployed Beta API service"
  value       = google_cloud_run_service.beta-api.status[0].url
}

output "beta_app_url" {
  description = "The URL of the deployed Beta App service"
  value       = google_cloud_run_service.beta-app.status[0].url
}

# output "n8n_url" {
#   description = "The URL of the deployed N8N service"
#   value       = google_cloud_run_service.n8n.status[0].url
# }

output "alpha_api_domain" {
  description = "The custom domain for Alpha API"
  value       = var.alpha_api_domain
}

output "alpha_app_domain" {
  description = "The custom domain for Alpha App"
  value       = var.alpha_app_domain
}

output "beta_api_domain" {
  description = "The custom domain for Beta API"
  value       = var.beta_api_domain
}

output "beta_app_domain" {
  description = "The custom domain for Beta App"
  value       = var.beta_app_domain
}

# output "n8n_domain" {
#   description = "The custom domain for N8N"
#   value       = var.n8n_domain
# }
