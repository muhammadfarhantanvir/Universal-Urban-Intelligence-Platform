import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { BuildingsResolver } from './buildings.resolver'
import { BuildingsService } from './buildings.service'
import { BuildingEntity } from './building.entity'

@Module({
  imports: [TypeOrmModule.forFeature([BuildingEntity])],
  providers: [BuildingsResolver, BuildingsService],
  exports: [BuildingsService],
})
export class BuildingsModule {}
