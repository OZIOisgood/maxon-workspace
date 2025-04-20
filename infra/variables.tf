variable "project" {
  description = "Project configuration"

  type = object({
    id     = string
    region = string
    apps = object({
      zap = object({
        api = object({
          name = string
          domain = string
          image  = string
        })
        mini_app = object({
          name = string
          domain = string
          image  = string
        })
      })
    })
  })

  default = {
    id     = "maxon-455314"
    region = "europe-west3"

    apps = {
      zap = {
        api = {
          name   = "zap-api"
          domain = "api.zap.m4xon.com"
          image  = "registry.gitlab.com/maxon-studios/maxon-workspace/zap-api:0.0.2"
        }
        mini_app = {
          name   = "zap-mini-app"
          domain = "mini.zap.m4xon.com"
          image  = "registry.gitlab.com/maxon-studios/maxon-workspace/zap-mini-app:0.0.1"
        }
      }
    }
  }
}
