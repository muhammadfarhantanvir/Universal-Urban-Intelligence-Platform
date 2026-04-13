import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, Index } from 'typeorm'

@Entity('sensor_readings')
export class SensorReadingEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  type: string

  @Column('float')
  value: number

  @Column()
  unit: string

  @Column('float')
  lat: number

  @Column('float')
  lng: number

  @CreateDateColumn()
  updatedAt: Date
}
