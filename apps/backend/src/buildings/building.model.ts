import { ObjectType, Field, ID, Float, Int, InputType } from '@nestjs/graphql'

@ObjectType()
export class Building {
  @Field(() => ID)
  id: string

  @Field()
  address: string

  @Field(() => Float)
  height: number

  @Field(() => Int)
  yearBuilt: number

  @Field()
  energyClass: string

  @Field()
  owner: string
}

@InputType()
export class BuildingUpdateInput {
  @Field({ nullable: true })
  address?: string

  @Field(() => Float, { nullable: true })
  height?: number

  @Field({ nullable: true })
  energyClass?: string

  @Field({ nullable: true })
  owner?: string
}

@ObjectType()
export class DashboardMetrics {
  @Field(() => Int)
  totalBuildings: number

  @Field()
  avgEnergyClass: string

  @Field(() => Int)
  activeAlerts: number

  @Field()
  dataFreshness: string

  @Field(() => Int)
  sensorCount: number

  @Field(() => Int)
  processingJobs: number
}
