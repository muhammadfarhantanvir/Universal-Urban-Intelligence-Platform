import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, ILike } from 'typeorm'
import { BuildingEntity } from './building.entity'
import { BuildingUpdateInput, DashboardMetrics } from './building.model'

@Injectable()
export class BuildingsService {
  constructor(
    @InjectRepository(BuildingEntity)
    private readonly repo: Repository<BuildingEntity>,
  ) {}

  async findById(id: string): Promise<BuildingEntity | null> {
    return this.repo.findOne({ where: { id } })
  }

  async search(query: string, limit = 10): Promise<BuildingEntity[]> {
    return this.repo.find({
      where: { address: ILike(`%${query}%`) },
      take: limit,
    })
  }

  async update(id: string, input: BuildingUpdateInput): Promise<BuildingEntity> {
    await this.repo.update(id, input)
    return this.repo.findOneOrFail({ where: { id } })
  }

  async getDashboardMetrics(): Promise<DashboardMetrics> {
    const totalBuildings = await this.repo.count()
    return {
      totalBuildings,
      avgEnergyClass: 'C',
      activeAlerts: 3,
      dataFreshness: new Date().toISOString(),
      sensorCount: 142,
      processingJobs: 0,
    }
  }
}
