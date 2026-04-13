import { Resolver, Query, Subscription, Args } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'
import { PubSub } from 'graphql-subscriptions'
import { SensorsService } from './sensors.service'
import { SensorReading, BBoxInput, SensorType, CityAlert } from './sensor.model'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

const pubSub = new PubSub()

// Emit a fake sensor update every 5 seconds for demo purposes
setInterval(() => {
  const service = new SensorsService(null as any)
  pubSub.publish('SENSOR_UPDATED', { sensorUpdated: service.generateLiveReading() })
}, 5000)

@Resolver()
export class SensorsResolver {
  constructor(private readonly sensorsService: SensorsService) {}

  @Query(() => [SensorReading])
  @UseGuards(JwtAuthGuard)
  sensorReadings(@Args('bbox') bbox: BBoxInput): Promise<SensorReading[]> {
    return this.sensorsService.findByBBox(bbox)
  }

  @Subscription(() => SensorReading, {
    filter: (payload, variables) => {
      if (!variables.types?.length) return true
      return variables.types.includes(payload.sensorUpdated.type)
    },
  })
  sensorUpdated(@Args('types', { type: () => [SensorType], nullable: true }) _types?: SensorType[]) {
    return pubSub.asyncIterator('SENSOR_UPDATED')
  }

  @Subscription(() => CityAlert)
  cityAlert() {
    return pubSub.asyncIterator('CITY_ALERT')
  }
}
