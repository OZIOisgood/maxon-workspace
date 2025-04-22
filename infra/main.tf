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
          name  = "PORT"
          value = tostring(var.zap_api_port)
        }

        ports {
          container_port = var.zap_api_port
        }
      }
    }
  }
}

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
