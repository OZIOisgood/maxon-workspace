resource "google_cloud_run_service" "zap-api" {
  name     = var.project.apps.zap.api.name
  location = var.project.region

  template {
    spec {
      containers {
        image = "${var.project.registry.path}/${var.project.apps.zap.api.name}:${var.project.version}"
      }
    }
  }
}

resource "google_cloud_run_domain_mapping" "zap-api-domain" {
  location = var.project.region
  name     = var.project.apps.zap.api.domain

  metadata {
    namespace = var.project.id
  }

  spec {
    route_name = google_cloud_run_service.zap-api.name
  }
}