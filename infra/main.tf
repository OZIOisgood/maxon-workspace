/* --------------------------------- GOOGLE CLOUD RUN --------------------------------- */

resource "google_cloud_run_service" "alpha-api" {
  name     = var.alpha_api_name
  location = var.region

  template {
    spec {
      containers {
        image = var.alpha_api_image

        env {
          name = "ALPHA_API_PORT"
          value = tostring(var.alpha_api_port)
        }

        env {
          name = "ALPHA_DB_URL"
          value = var.alpha_db_url
        }

        env {
          name = "ALPHA_API_AUTH_JWT_SECRET"
          value = var.alpha_api_auth_jwt_secret
        }

        ports {
          container_port = var.alpha_api_port
        }
      }
    }
  }
}

resource "google_cloud_run_service" "alpha-app" {
  name     = var.alpha_app_name
  location = var.region

  template {
    spec {
      containers {
        image = var.alpha_app_image

        env {
          name = "ALPHA_APP_PORT"
          value = tostring(var.alpha_app_port)
        }

        ports {
          container_port = var.alpha_app_port
        }
      }
    }
  }
}

# /* --------------------------------- DOMAIN MAPPING --------------------------------- */

resource "google_cloud_run_domain_mapping" "alpha-api-domain" {
  location = var.region
  name     = var.alpha_api_domain

  metadata {
    namespace = var.project_id
  }

  spec {
    route_name = google_cloud_run_service.alpha-api.name
  }
}

resource "google_cloud_run_domain_mapping" "alpha-app-domain" {
  location = var.region
  name     = var.alpha_app_domain

  metadata {
    namespace = var.project_id
  }

  spec {
    route_name = google_cloud_run_service.alpha-app.name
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

resource "google_cloud_run_service_iam_policy" "alpha-api-iam-policy" {
  location    = google_cloud_run_service.alpha-api.location
  project     = google_cloud_run_service.alpha-api.project
  service     = google_cloud_run_service.alpha-api.name

  policy_data = data.google_iam_policy.noauth.policy_data
}

resource "google_cloud_run_service_iam_policy" "alpha-app-iam-policy" {
  location    = google_cloud_run_service.alpha-app.location
  project     = google_cloud_run_service.alpha-app.project
  service     = google_cloud_run_service.alpha-app.name

  policy_data = data.google_iam_policy.noauth.policy_data
}