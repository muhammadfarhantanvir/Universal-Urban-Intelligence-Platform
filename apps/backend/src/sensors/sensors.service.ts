import { Injectable } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository, Between } from 'typeorm'
import { SensorReadingEntity } from './sensor-reading.entity'
import { BBoxInput, SensorReading, SensorType } from './sensor.model'

@Injectable()
export class SensorsService {
  constructor(
    @InjectRepository(SensorReadingEntity)
    private readonly repo: Repository<SensorReadingEntity>,
  ) {}

  async findByBBox(bbox: BBoxInput): Promise<SensorReading[]> {
    const rows = await this.repo.find({
      where: {
        lat: Between(bbox.minLat, bbox.maxLat),
        lng: Between(bbox.minLng, bbox.maxLng),
      },
      take: 500,
    })
    return rows.map(this.toModel)
  }

  // Simulates a live sensor update for subscription testing
  generateLiveReading(type?: SensorType): SensorReading {
    const t = type ?? this.randomType()
    return {
      id: crypto.randomUUID(),
      type: t,
      value: this.randomValue(t),
      unit: this.unitFor(t),
      location: { lat: 52.52 + (Math.random() - 0.5) * 0.05, lng: 13.405 + (Math.random() - 0.5) * 0.05 },
      updatedAt: new Date().toISOString(),
    }
  }

  private toModel(e: SensorReadingEntity): SensorReading {
    return {
      id: e.id,
      type: e.type as SensorType,
      value: e.value,
      unit: e.unit,
      location: { lat: e.lat, lng: e.lng },
      updatedAt: e.updatedAt.toISOString(),
    }
  }

  private randomType(): SensorType {
    const types = Object.values(SensorType)
    return types[Math.floor(Math.random() * types.length)]
  }

  private randomValue(type: SensorType): number {
    const ranges: Record<SensorType, [number, number]> = {
      [SensorType.AIR_QUALITY]: [10, 150],
      [SensorType.TRAFFIC]: [100, 2000],
      [SensorType.NOISE]: [40, 90],
      [SensorType.TEMPERATURE]: [5, 35],
    }
    const [min, max] = ranges[type]
    return Math.round(min + Math.random() * (max - min))
  }

  private unitFor(type: SensorType): string {
    return { [SensorType.AIR_QUALITY]: 'AQI', [SensorType.TRAFFIC]: 'veh/h', [SensorType.NOISE]: 'dB', [SensorType.TEMPERATURE]: '°C' }[type]
  }
}
