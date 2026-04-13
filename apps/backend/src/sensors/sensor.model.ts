import { ObjectType, Field, ID, Float, InputType, registerEnumType } from '@nestjs/graphql'

export enum SensorType {
  AIR_QUALITY = 'air_quality',
  TRAFFIC = 'traffic',
  NOISE = 'noise',
  TEMPERATURE = 'temperature',
}

registerEnumType(SensorType, { name: 'SensorType' })

@ObjectType()
export class GeoPoint {
  @Field(() => Float)
  lat: number

  @Field(() => Float)
  lng: number
}

@ObjectType()
export class SensorReading {
  @Field(() => ID)
  id: string

  @Field(() => SensorType)
  type: SensorType

  @Field(() => Float)
  value: number

  @Field()
  unit: string

  @Field(() => GeoPoint)
  location: GeoPoint

  @Field()
  updatedAt: string
}

@InputType()
export class BBoxInput {
  @Field(() => Float) minLng: number
  @Field(() => Float) minLat: number
  @Field(() => Float) maxLng: number
  @Field(() => Float) maxLat: number
}

@ObjectType()
export class CityAlert {
  @Field(() => ID)
  id: string

  @Field()
  title: string

  @Field()
  message: string

  @Field()
  severity: string

  @Field()
  timestamp: string
}
