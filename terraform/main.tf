terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 3.100"
    }
  }
}

provider "azurerm" {
  features {}
}

resource "azurerm_resource_group" "smartwaste_rg" {
  name     = "smartwaste-soa-rg"
  location = "Central India"
}

resource "azurerm_virtual_network" "smartwaste_vnet" {
  name                = "smartwaste-vnet"
  address_space       = ["10.0.0.0/16"]
  location            = azurerm_resource_group.smartwaste_rg.location
  resource_group_name = azurerm_resource_group.smartwaste_rg.name
}

resource "azurerm_subnet" "smartwaste_subnet" {
  name                 = "smartwaste-subnet"
  resource_group_name  = azurerm_resource_group.smartwaste_rg.name
  virtual_network_name = azurerm_virtual_network.smartwaste_vnet.name
  address_prefixes     = ["10.0.1.0/24"]
}

resource "azurerm_public_ip" "smartwaste_ip" {
  name                = "smartwaste-public-ip"
  location            = azurerm_resource_group.smartwaste_rg.location
  resource_group_name = azurerm_resource_group.smartwaste_rg.name
  allocation_method   = "Static"
  sku                 = "Standard"
}

resource "azurerm_network_security_group" "smartwaste_nsg" {
  name                = "smartwaste-nsg"
  location            = azurerm_resource_group.smartwaste_rg.location
  resource_group_name = azurerm_resource_group.smartwaste_rg.name

  security_rule {
    name                       = "Allow-SSH-And-Microservices"
    priority                   = 100
    direction                  = "Inbound"
    access                     = "Allow"
    protocol                   = "Tcp"
    source_port_range          = "*"
    destination_port_ranges    = ["22", "8080", "8761", "5173"]
    source_address_prefix      = "*"
    destination_address_prefix = "*"
  }
}

resource "azurerm_network_interface" "smartwaste_nic" {
  name                = "smartwaste-nic"
  location            = azurerm_resource_group.smartwaste_rg.location
  resource_group_name = azurerm_resource_group.smartwaste_rg.name

  ip_configuration {
    name                          = "internal"
    subnet_id                     = azurerm_subnet.smartwaste_subnet.id
    private_ip_address_allocation = "Dynamic"
    public_ip_address_id          = azurerm_public_ip.smartwaste_ip.id
  }
}

resource "azurerm_network_interface_security_group_association" "nsg_assoc" {
  network_interface_id      = azurerm_network_interface.smartwaste_nic.id
  network_security_group_id = azurerm_network_security_group.smartwaste_nsg.id
}

resource "azurerm_linux_virtual_machine" "smartwaste_vm" {
  name                            = "smartwaste-microservices-vm"
  resource_group_name             = azurerm_resource_group.smartwaste_rg.name
  location                        = azurerm_resource_group.smartwaste_rg.location
  size                            = "Standard_B2s"
  admin_username                  = "azureuser"
  admin_password                  = "SmartWaste@2026"
  disable_password_authentication = false

  network_interface_ids = [
    azurerm_network_interface.smartwaste_nic.id,
  ]

  os_disk {
    caching              = "ReadWrite"
    storage_account_type = "Standard_LRS"
  }

  source_image_reference {
    publisher = "Canonical"
    offer     = "0001-com-ubuntu-server-jammy"
    sku       = "22_04-lts"
    version   = "latest"
  }

  custom_data = base64encode(<<-EOF
    #!/bin/bash
    apt-get update -y
    apt-get install -y docker.io docker-compose-v2 git nodejs npm
    systemctl start docker
    systemctl enable docker
    usermod -aG docker azureuser
    cd /home/azureuser
    git clone https://github.com/MonikaMithra07/smartwaste-microservices.git
    cd smartwaste-microservices
    docker compose up -d --build
  EOF
  )
}

output "live_public_ip" {
  value = azurerm_public_ip.smartwaste_ip.ip_address
}

output "api_gateway_url" {
  value = "http://${azurerm_public_ip.smartwaste_ip.ip_address}:8080"
}

output "eureka_dashboard_url" {
  value = "http://${azurerm_public_ip.smartwaste_ip.ip_address}:8761"
}