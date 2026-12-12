variable "location" {
  description = "Azure region for resources"
  type        = string
  default     = "eastus"
}

variable "project_name" {
  description = "Base prefix for resource naming"
  type        = string
  default     = "krish-webapp"
}