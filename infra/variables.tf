variable "project" {
  description = "Project configuration"

  type = object({
    id     = string
    region = string
    version = string

    registry = object({
      path = string
    })

    apps = object({
      zap = object({
        api = object({
          name = string
          domain = string
          image  = string
        })
      })
    })
  })

  default = {
    id     = env("GCP_PROJECT_ID")
    region = env("GCP_REGION")
    version = env("VERSION")

    registry = {
      path = env("DOCKER_REGISTRY_PATH")
    }

    apps = {
      zap = {
        api = {
          name   = "zap-api"
          domain = "api.zap.m4xon.com"
        }
      }
    }
  }
}
