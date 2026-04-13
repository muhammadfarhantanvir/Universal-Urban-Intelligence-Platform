import { gql } from '@apollo/client'

export const SENSOR_UPDATES_SUBSCRIPTION = gql`
  subscription SensorUpdates($types: [SensorType!]) {
    sensorUpdated(types: $types) {
      id
      type
      value
      unit
      location { lat lng }
      updatedAt
    }
  }
`

export const UPLOAD_PROGRESS_SUBSCRIPTION = gql`
  subscription UploadProgress($jobId: ID!) {
    uploadProgress(jobId: $jobId) {
      jobId
      status
      progress
      error
    }
  }
`

export const ALERT_SUBSCRIPTION = gql`
  subscription CityAlerts {
    cityAlert {
      id
      title
      message
      severity
      timestamp
    }
  }
`
