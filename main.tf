resource "azurerm_resource_group" "rg" {
  name     = "rg-krish-webapp-cicd"
  location = "canadacentral"
}

resource "azurerm_container_app_environment" "env" {
  name                = "cae-krish-webapp-cicd"
  location            = azurerm_resource_group.rg.location
  resource_group_name = azurerm_resource_group.rg.name
}

resource "azurerm_container_app" "app" {
  name                         = "ca-krish-webapp-cicd"
  container_app_environment_id = azurerm_container_app_environment.env.id
  resource_group_name          = azurerm_resource_group.rg.name
  revision_mode                = "Single"

  template {
    container {
      name   = "webapp"
      image  = "mcr.microsoft.com/azuredocs/containerapps-helloworld:latest"
      cpu    = 0.25
      memory = "0.5Gi"
    }
  }

  ingress {
    external_enabled = true
    target_port      = 80
    traffic_weight {
      latest_revision = true
      percentage      = 100
    }
  }
}

output "webapp_url" {
  value = "https://${azurerm_container_app.app.ingress[0].fqdn}"
}