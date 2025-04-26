/* --------------------------------- GOOGLE CLOUD RUN --------------------------------- */

resource "google_cloud_run_service" "zap-api" {
  name     = var.zap_api_name
  location = var.region

  template {
    spec {
      containers {
        image = var.zap_api_image

        env {
          name = "ZAP_API_PORT"
          value = tostring(var.zap_api_port)
        }

        ports {
          container_port = var.zap_api_port
        }
      }
    }
  }
}

# /* --------------------------------- DOMAIN MAPPING --------------------------------- */

# resource "google_cloud_run_domain_mapping" "zap-api-domain" {
#   location = var.region
#   name     = var.zap_api_domain

#   metadata {
#     namespace = var.project_id
#   }

#   spec {
#     route_name = google_cloud_run_service.zap-api.name
#   }
# }

# /* --------------------------------------- IAM -------------------------------------- */

# data "google_iam_policy" "noauth" {
#   binding {
#     role = "roles/run.invoker"
#     members = [
#       "allUsers",
#     ]
#   }
# }

# resource "google_cloud_run_service_iam_policy" "noauth" {
#   location    = google_cloud_run_service.default.location
#   project     = google_cloud_run_service.default.project
#   service     = google_cloud_run_service.default.name

#   policy_data = data.google_iam_policy.noauth.policy_data
# }