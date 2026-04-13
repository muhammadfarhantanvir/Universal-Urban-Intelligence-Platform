import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { SensorsResolver } from './sensors.resolver'
import { SensorsService } from './sensors.service'
import { SensorReadingEntity } from './sensor-reading.entity'

@Module({
  imports: [TypeOrmModule.forFeature([SensorReadingEntity])],
  providers: [SensorsResolver, SensorsService],
  exports: [SensorsService],
})
export class SensorsModule {}
