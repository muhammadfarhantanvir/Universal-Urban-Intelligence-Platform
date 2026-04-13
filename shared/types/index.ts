import { z } from 'zod'

// Building
export const BuildingSchema = z.object({
  id: z.string(),
  address: z.string(),
  height: z.number(),
  yearBuilt: z.number().int(),
  energyClass: z.enum(['A+', 'A', 'B', 'C', 'D', 'E', 'F', 'G']),
  owner: z.string(),
  geometry: z.object({ type: z.literal('Point'), coordinates: z.tuple([z.number(), z.number()]) }),
})

export type Building = z.infer<typeof BuildingSchema>

// Sensor reading
export const SensorReadingSchema = z.object({
  id: z.string(),
  type: z.enum(['air_quality', 'traffic', 'noise', 'temperature']),
  value: z.number(),
  unit: z.string(),
  location: z.object({ lat: z.number(), lng: z.number() }),
  updatedAt: z.string().datetime(),
})

export type SensorReading = z.infer<typeof SensorReadingSchema>

// User roles
export const UserRoleSchema = z.enum(['admin', 'city_official', 'citizen'])
export type UserRole = z.infer<typeof UserRoleSchema>

// Upload job
export const UploadJobSchema = z.object({
  jobId: z.string(),
  fileName: z.string(),
  status: z.enum(['pending', 'processing', 'complete', 'failed']),
  progress: z.number().min(0).max(100),
})

export type UploadJob = z.infer<typeof UploadJobSchema>
