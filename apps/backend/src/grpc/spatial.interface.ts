import { Observable } from 'rxjs'

export interface ShadowImpactRequest {
  longitude: number
  latitude: number
  buildingHeight: number
  sunAzimuth: number
}

export interface ShadowImpact {
  parcelId: string
  shadowAreaM2: number
}

export interface ShadowImpactResponse {
  impacts: ShadowImpact[]
}

export interface ProximityRequest {
  longitude: number
  latitude: number
  radiusMeters: number
  featureType: string
}

export interface NearbyFeature {
  id: string
  name: string
  distanceM: number
}

export interface ProximityResponse {
  features: NearbyFeature[]
}

export interface SearchRequest {
  query: string
  topK: number
}

export interface SearchResponse {
  answer: string
  sourceDocuments: string[]
}

export interface SpatialServiceClient {
  getShadowImpact(data: ShadowImpactRequest): Observable<ShadowImpactResponse>
  getProximityFeatures(data: ProximityRequest): Observable<ProximityResponse>
  searchDocuments(data: SearchRequest): Observable<SearchResponse>
}
