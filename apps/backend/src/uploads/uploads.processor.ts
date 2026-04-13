import { Processor, Process, OnQueueProgress, OnQueueCompleted, OnQueueFailed } from '@nestjs/bull'
import { Logger } from '@nestjs/common'
import { Job } from 'bull'
import { PubSub } from 'graphql-subscriptions'
import { UploadStatus } from './upload.model'

export interface GeoJsonUploadJob {
  fileKey: string
  userId: string
  fileName: string
  jobId: string
}

// Shared pubsub — in production use Redis-backed pubsub
export const uploadPubSub = new PubSub()

@Processor('geojson-uploads')
export class UploadsProcessor {
  private readonly logger = new Logger(UploadsProcessor.name)

  @Process('process-geojson')
  async handleGeoJsonUpload(job: Job<GeoJsonUploadJob>) {
    const { fileKey, jobId, fileName } = job.data
    this.logger.log(`Processing GeoJSON: ${fileName} (${fileKey})`)

    await this.publishProgress(jobId, UploadStatus.PROCESSING, 5)

    // Step 1: Stream from MinIO
    await this.simulateStep(job, 15, 'Streaming from MinIO')

    // Step 2: Validate GeoJSON structure
    await this.simulateStep(job, 35, 'Validating GeoJSON')

    // Step 3: Chunk features (500MB files processed in 10k-feature batches)
    await this.simulateStep(job, 60, 'Chunking features')

    // Step 4: Bulk insert into PostGIS
    await this.simulateStep(job, 85, 'Inserting into PostGIS')

    // Step 5: Rebuild spatial index
    await this.simulateStep(job, 100, 'Rebuilding spatial index')

    await this.publishProgress(jobId, UploadStatus.COMPLETE, 100)
    return { status: 'complete', fileKey }
  }

  @OnQueueFailed()
  async onFailed(job: Job<GeoJsonUploadJob>, err: Error) {
    this.logger.error(`Job ${job.id} failed: ${err.message}`)
    await this.publishProgress(job.data.jobId, UploadStatus.FAILED, 0, err.message)
  }

  private async simulateStep(job: Job, progress: number, step: string) {
    this.logger.debug(`[${job.data.fileName}] ${step}`)
    await job.progress(progress)
    await this.publishProgress(job.data.jobId, UploadStatus.PROCESSING, progress)
    await new Promise((r) => setTimeout(r, 300)) // simulate I/O
  }

  private async publishProgress(jobId: string, status: UploadStatus, progress: number, error?: string) {
    await uploadPubSub.publish('UPLOAD_PROGRESS', {
      uploadProgress: { jobId, status, progress, error },
    })
  }
}
