locals {
  zap_api_image_remote = replace(
    var.project.apps.zap.api.image,
    "registry.gitlab.com/",
    "${var.project.region}-docker.pkg.dev/${var.project.id}/gitlab-proxy/"
  )
}

resource "google_cloud_run_service" "zap-api" {
  name     = "zap-api"
  location = var.project.region

  template {
    spec {
      containers {
        image = local.zap_api_image_remote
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