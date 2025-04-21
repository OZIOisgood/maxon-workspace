provider "google" {
  project     = var.project.id
  region      = var.project.region
  credentials = file(pathexpand(env("GOOGLE_APPLICATION_CREDENTIALS")))
}
