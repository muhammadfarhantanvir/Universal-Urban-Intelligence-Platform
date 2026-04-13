import { gql } from '@apollo/client'

export const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    login(email: $email, password: $password) {
      token
      user {
        id
        name
        email
        role
      }
    }
  }
`

export const UPLOAD_GEOJSON = gql`
  mutation UploadGeoJson($file: Upload!, $name: String!) {
    uploadGeoJson(file: $file, name: $name) {
      jobId
      fileName
      status
      progress
    }
  }
`

export const UPDATE_BUILDING = gql`
  mutation UpdateBuilding($id: ID!, $input: BuildingUpdateInput!) {
    updateBuilding(id: $id, input: $input) {
      id
      address
      energyClass
    }
  }
`
