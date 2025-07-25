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

        env {
          name = "ZAP_DB_URL"
          value = var.zap_db_url
        }

        env {
          name = "ZAP_API_AUTH_JWT_SECRET"
          value = var.zap_api_auth_jwt_secret
        }

        ports {
          container_port = var.zap_api_port
        }
      }
    }
  }
}

resource "google_cloud_run_service" "zap-mini-app" {
  name     = var.zap_mini_app_name
  location = var.region

  template {
    spec {
      containers {
        image = var.zap_mini_app_image

        env {
          name = "ZAP_MINI_APP_PORT"
          value = tostring(var.zap_mini_app_port)
        }

        ports {
          container_port = var.zap_mini_app_port
        }
      }
    }
  }
}

# /* --------------------------------- DOMAIN MAPPING --------------------------------- */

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

resource "google_cloud_run_domain_mapping" "zap-mini-app-domain" {
  location = var.region
  name     = var.zap_mini_app_domain

  metadata {
    namespace = var.project_id
  }

  spec {
    route_name = google_cloud_run_service.zap-mini-app.name
  }
}

# /* --------------------------------------- IAM -------------------------------------- */

data "google_iam_policy" "noauth" {
  binding {
    role = "roles/run.invoker"
    members = [
      "allUsers",
    ]
  }
}

resource "google_cloud_run_service_iam_policy" "zap-api-iam-policy" {
  location    = google_cloud_run_service.zap-api.location
  project     = google_cloud_run_service.zap-api.project
  service     = google_cloud_run_service.zap-api.name

  policy_data = data.google_iam_policy.noauth.policy_data
}

resource "google_cloud_run_service_iam_policy" "zap-mini-app-iam-policy" {
  location    = google_cloud_run_service.zap-mini-app.location
  project     = google_cloud_run_service.zap-mini-app.project
  service     = google_cloud_run_service.zap-mini-app.name

  policy_data = data.google_iam_policy.noauth.policy_data
}