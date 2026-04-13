output "frontend_url" {
  description = "URL of the frontend application"
  value       = aws_cloudfront_distribution.frontend.domain_name
}

output "api_endpoint" {
  description = "GraphQL API endpoint"
  value       = aws_api_gateway_stage.api.invoke_url
}

output "database_endpoint" {
  description = "PostgreSQL/PostGIS database endpoint"
  value       = aws_rds_cluster.database.endpoint
}
