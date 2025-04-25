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

/* --------------------------------- DOMAIN MAPPING --------------------------------- */

resource "google_cloud_run_domain_mapping" "zap-api-domain" {
  location = var.region
  name     = var.zap_api_domain

  metadata {
    namespace = var.project_id
  }

  spec {
    route_name = google_cloud_run_service.zap-api.name
  }
}

/* --------------------------------------- IAM -------------------------------------- */

// Define a policy that allows any user to invoke the Cloud Run service.
data "google_iam_policy" "noauth" {
  binding {
    role    = "roles/run.invoker"
    members = ["allUsers"]
  }
}

// Apply the policy to the Cloud Run service.
resource "google_cloud_run_service_iam_policy" "noauth" {
  location = google_cloud_run_service.parma_mining_discord_cloud_run.location
  project  = google_cloud_run_service.parma_mining_discord_cloud_run.project
  service  = google_cloud_run_service.parma_mining_discord_cloud_run.name

  policy_data = data.google_iam_policy.noauth.policy_data
}