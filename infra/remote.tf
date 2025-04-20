resource "google_artifact_registry_repository" "gitlab_proxy" {
  project       = var.project.id
  location      = var.project.region
  repository_id = "gitlab-proxy"
  format        = "DOCKER"
  mode          = "REMOTE_REPOSITORY"

  description = "Pull‑through cache for registry.gitlab.com"

  remote_repository_config {
    # docker_repository {
    #   custom_repository {
    #     uri = "https://registry.gitlab.com"
    #   }
    # }
    
    docker_repository {
      public_repository = "PUBLIC_REPOSITORY_UNSPECIFIED"

      custom_repository {
        uri = "https://registry.gitlab.com"
      }
    }
  }
}
