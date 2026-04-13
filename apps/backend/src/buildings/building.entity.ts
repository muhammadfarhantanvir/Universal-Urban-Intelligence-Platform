import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, UpdateDateColumn, Index } from 'typeorm'

@Entity('buildings')
export class BuildingEntity {
  @PrimaryGeneratedColumn('uuid')
  id: string

  @Column()
  address: string

  @Column('float')
  height: number

  @Column('int')
  yearBuilt: number

  @Column({ length: 3 })
  energyClass: string

  @Column()
  owner: string

  // PostGIS geometry stored as WKT — use raw queries for spatial ops
  @Column({ type: 'text', nullable: true })
  geometryWkt: string | null

  @CreateDateColumn()
  createdAt: Date

  @UpdateDateColumn()
  updatedAt: Date
}
