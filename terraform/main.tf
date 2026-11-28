terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
      version = "~> 5.0"
    }
  }
}

provider "aws" {
  region = "ap-south-1" # Mumbai region
}

# Security Group opening ports for SSH, Frontend, API Gateway, and Eureka
resource "aws_security_group" "smartwaste_sg" {
  name        = "smartwaste-microservices-sg"
  description = "Allow HTTP, Frontend, API Gateway, Eureka, and SSH"

  ingress {
    description = "SSH"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "React Frontend"
    from_port   = 5173
    to_port     = 5173
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "API Gateway"
    from_port   = 8080
    to_port     = 8080
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  ingress {
    description = "Eureka Dashboard"
    from_port   = 8761
    to_port     = 8761
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }
}

# Ubuntu 22.04 LTS AMI in ap-south-1
data "aws_ami" "ubuntu" {
  most_recent = true
  owners      = ["099720109477"] # Canonical

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"]
  }
}

# EC2 Instance with automated Docker & Compose bootstrap
resource "aws_instance" "smartwaste_server" {
  ami                    = data.aws_ami.ubuntu.id
  instance_type          = "t3.medium" # 4GB RAM recommended for 7 Spring Boot containers
  vpc_security_group_ids = [aws_security_group.smartwaste_sg.id]

  user_data = <<-EOF
              #!/bin/bash
              apt-get update -y
              apt-get install -y docker.io docker-compose-v2 git
              systemctl start docker
              systemctl enable docker
              usermod -aG docker ubuntu
              EOF

  tags = {
    Name = "SmartWaste-Microservices-Host"
  }
}

output "public_ip" {
  description = "Public IP of the SmartWaste EC2 Server"
  value       = aws_instance.smartwaste_server.public_ip
}

output "api_gateway_url" {
  value = "http://${aws_instance.smartwaste_server.public_ip}:8080"
}

output "eureka_dashboard_url" {
  value = "http://${aws_instance.smartwaste_server.public_ip}:8761"
}