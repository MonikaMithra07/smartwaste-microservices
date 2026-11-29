terraform {
  required_providers {
    render = {
      source  = "render-oss/render"
      version = "~> 1.9.1"
    }
  }
}

provider "render" {}

resource "render_postgres" "smartwaste_db" {
  name          = "smartwaste-db"
  database_name = "smartwaste_db"
  database_user = "postgres"
  plan          = "free"
  region        = "oregon"
  version       = "16"
}

resource "render_web_service" "smartwaste_auth_api" {
  name   = "smartwaste-auth-api"
  plan   = "free"
  region = "oregon"

  runtime_source = {
    docker = {
      repo_url        = "https://github.com/MonikaMithra07/smartwaste-microservices"
      branch          = "main"
      dockerfile_path = "./Dockerfile.render"
      auto_deploy     = true
    }
  }
}