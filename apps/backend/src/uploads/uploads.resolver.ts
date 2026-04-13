import { Resolver, Mutation, Subscription, Args, ID } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'
import { InjectQueue } from '@nestjs/bull'
import { Queue } from 'bull'
import { UploadJob, UploadProgress, UploadStatus } from './upload.model'
import { uploadPubSub } from './uploads.processor'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { CurrentUser } from '../auth/current-user.decorator'
import { User } from '../auth/user.model'

@Resolver()
export class UploadsResolver {
  constructor(
    @InjectQueue('geojson-uploads') private readonly uploadQueue: Queue,
  ) {}

  @Mutation(() => UploadJob)
  @UseGuards(JwtAuthGuard)
  async uploadGeoJson(
    @Args('fileName') fileName: string,
    @Args('fileKey') fileKey: string,
    @CurrentUser() user: User,
  ): Promise<UploadJob> {
    const jobId = crypto.randomUUID()

    await this.uploadQueue.add('process-geojson', {
      fileKey,
      fileName,
      userId: user.id,
      jobId,
    })

    return { jobId, fileName, status: UploadStatus.PENDING, progress: 0 }
  }

  @Subscription(() => UploadProgress, {
    filter: (payload, variables) => payload.uploadProgress.jobId === variables.jobId,
  })
  uploadProgress(@Args('jobId', { type: () => ID }) _jobId: string) {
    return uploadPubSub.asyncIterator('UPLOAD_PROGRESS')
  }
}
