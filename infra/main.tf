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

resource "google_cloud_run_service" "beta-api" {
  name     = var.beta_api_name
  location = var.region

  template {
    spec {
      containers {
        image = var.beta_api_image

        env {
          name = "BETA_API_PORT"
          value = tostring(var.beta_api_port)
        }

        env {
          name = "BETA_DB_URL"
          value = var.beta_db_url
        }

        env {
          name = "BETA_API_AUTH_JWT_SECRET"
          value = var.beta_api_auth_jwt_secret
        }

        ports {
          container_port = var.beta_api_port
        }
      }
    }
  }
}

resource "google_cloud_run_service" "beta-app" {
  name     = var.beta_app_name
  location = var.region

  template {
    spec {
      containers {
        image = var.beta_app_image

        env {
          name = "BETA_APP_PORT"
          value = tostring(var.beta_app_port)
        }

        ports {
          container_port = var.beta_app_port
        }
      }
    }
  }
}

# resource "google_cloud_run_service" "n8n" {
#   name     = var.n8n_name
#   location = var.region
# 
#   template {
#     spec {
#       containers {
#         image = var.n8n_image
# 
#         env {
#           name = "N8N_PORT"
#           value = tostring(var.n8n_port)
#         }
#         
#         env {
#           name = "N8N_LISTEN_ADDRESS"
#           value = "0.0.0.0"
#         }
# 
#         env {
#           name = "DB_TYPE"
#           value = "postgresdb"
#         }
# 
#         env {
#           name = "DB_POSTGRESDB_DATABASE"
#           value = var.n8n_db_database
#         }
# 
#         env {
#           name = "DB_POSTGRESDB_HOST"
#           value = var.n8n_db_host
#         }
# 
#         env {
#           name = "DB_POSTGRESDB_PORT"
#           value = tostring(var.n8n_db_port)
#         }
# 
#         env {
#           name = "DB_POSTGRESDB_USER"
#           value = var.n8n_db_user
#         }
# 
#         env {
#           name = "DB_POSTGRESDB_SCHEMA"
#           value = var.n8n_db_schema
#         }
# 
#         env {
#           name = "DB_POSTGRESDB_PASSWORD"
#           value = var.n8n_db_password
#         }
# 
#         # Neon requires TLS (sslmode=require). Enable SSL in n8n:
#         env {
#           name = "DB_POSTGRESDB_SSL_ENABLED"
#           value = "true"
#         }
# 
#         env {
#           name = "N8N_ENCRYPTION_KEY"
#           value = var.n8n_encryption_key
#         }
# 
#         env {
#           name = "WEBHOOK_URL"
#           value = var.n8n_webhook_url
#         }
# 
#         env {
#           name = "GENERIC_TIMEZONE"
#           value = "UTC"
#         }
# 
#         env {
#           name = "N8N_METRICS"
#           value = "true"
#         }
# 
#         # Align declared container port (not strictly required by Cloud Run, but clearer)
#         ports {
#           container_port = var.n8n_port
#         }
#       }
# 
#       # Add startup timeout for first-boot migrations
#       timeout_seconds = 300
#     }
#   }
# }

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

resource "google_cloud_run_domain_mapping" "beta-api-domain" {
  location = var.region
  name     = var.beta_api_domain

  metadata {
    namespace = var.project_id
  }

  spec {
    route_name = google_cloud_run_service.beta-api.name
  }
}

resource "google_cloud_run_domain_mapping" "beta-app-domain" {
  location = var.region
  name     = var.beta_app_domain

  metadata {
    namespace = var.project_id
  }

  spec {
    route_name = google_cloud_run_service.beta-app.name
  }
}

# resource "google_cloud_run_domain_mapping" "n8n-domain" {
#   location = var.region
#   name     = var.n8n_domain
# 
#   metadata {
#     namespace = var.project_id
#   }
# 
#   spec {
#     route_name = google_cloud_run_service.n8n.name
#   }
# }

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

resource "google_cloud_run_service_iam_policy" "beta-api-iam-policy" {
  location    = google_cloud_run_service.beta-api.location
  project     = google_cloud_run_service.beta-api.project
  service     = google_cloud_run_service.beta-api.name

  policy_data = data.google_iam_policy.noauth.policy_data
}

resource "google_cloud_run_service_iam_policy" "beta-app-iam-policy" {
  location    = google_cloud_run_service.beta-app.location
  project     = google_cloud_run_service.beta-app.project
  service     = google_cloud_run_service.beta-app.name

  policy_data = data.google_iam_policy.noauth.policy_data
}

# resource "google_cloud_run_service_iam_policy" "n8n-iam-policy" {
#   location    = google_cloud_run_service.n8n.location
#   project     = google_cloud_run_service.n8n.project
#   service     = google_cloud_run_service.n8n.name
# 
#   policy_data = data.google_iam_policy.noauth.policy_data
# }
