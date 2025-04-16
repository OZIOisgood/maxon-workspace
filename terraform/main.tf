provider "aws" {
  region     = "eu-central-1"
}

# Create Route 53 hosted zone for m4xon.com
resource "aws_route53_zone" "main" {
  name = "m4xon.com"
  comment = "Managed by Terraform for ECS Fargate"
}

# Output the nameservers for the hosted zone
# You'll need to configure these in Squarespace
output "nameservers" {
  value = aws_route53_zone.main.name_servers
  description = "Nameservers for the Route 53 hosted zone"
}
