provider "google" {
  project     = var.project.id
  region      = var.project.region
  credentials = "gcp-key.json"
}
