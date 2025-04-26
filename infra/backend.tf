terraform {
  backend "http" {
    address = var.backend_http_address
    lock_address = var.backend_http_lock_address
    unlock_address = var.backend_http_unlock_address
    username = var.backend_http_username
    password = var.backend_http_password
    lock_method = var.backend_http_lock_method
    unlock_method = var.backend_http_unlock_method
    retry_wait_min = var.backend_http_retry_wait_min
  }
}
