import { ObjectType, Field, ID, Float, InputType } from '@nestjs/graphql'

@ObjectType()
export class ShadowImpact {
  @Field(() => ID)
  parcelId: string

  @Field(() => Float)
  shadowAreaM2: number
}

@ObjectType()
export class NearbyFeature {
  @Field(() => ID)
  id: string

  @Field()
  name: string

  @Field(() => Float)
  distanceM: number
}

@ObjectType()
export class SearchResult {
  @Field()
  answer: string

  @Field(() => [String])
  sourceDocuments: string[]
}

@InputType()
export class ShadowAnalysisInput {
  @Field(() => Float) longitude: number
  @Field(() => Float) latitude: number
  @Field(() => Float) buildingHeight: number
  @Field(() => Float) sunAzimuth: number
}

@InputType()
export class ProximityInput {
  @Field(() => Float) longitude: number
  @Field(() => Float) latitude: number
  @Field(() => Float) radiusMeters: number
  @Field() featureType: string
}
