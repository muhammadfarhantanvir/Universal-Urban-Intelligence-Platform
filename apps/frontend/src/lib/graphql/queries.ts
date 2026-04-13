import { gql } from '@apollo/client'

export const GET_BUILDING_DETAILS = gql`
  query GetBuildingDetails($id: ID!) {
    building(id: $id) {
      id
      address
      height
      yearBuilt
      energyClass
      owner
    }
  }
`

export const GET_SENSOR_LAYERS = gql`
  query GetSensorLayers($bbox: BBoxInput!) {
    sensorReadings(bbox: $bbox) {
      id
      type
      value
      unit
      location { lat lng }
      updatedAt
    }
  }
`

export const SEARCH_BUILDINGS = gql`
  query SearchBuildings($query: String!, $limit: Int) {
    searchBuildings(query: $query, limit: $limit) {
      id
      address
      height
      energyClass
    }
  }
`

export const GET_DASHBOARD_METRICS = gql`
  query GetDashboardMetrics {
    dashboardMetrics {
      totalBuildings
      avgEnergyClass
      activeAlerts
      dataFreshness
      sensorCount
      processingJobs
    }
  }
`
