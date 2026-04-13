import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { BuildingEntity } from '../buildings/building.entity'
import { SensorReadingEntity } from '../sensors/sensor-reading.entity'

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST ?? 'localhost',
      port: 5432,
      username: process.env.DB_USER ?? 'urban_user',
      password: process.env.DB_PASSWORD ?? 'urban_pass',
      database: process.env.DB_NAME ?? 'urban_db',
      entities: [BuildingEntity, SensorReadingEntity],
      synchronize: process.env.NODE_ENV !== 'production',
      logging: process.env.NODE_ENV === 'development',
    }),
  ],
})
export class DatabaseModule {}
