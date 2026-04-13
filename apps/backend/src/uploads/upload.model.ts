import { ObjectType, Field, ID, Int, registerEnumType } from '@nestjs/graphql'

export enum UploadStatus {
  PENDING = 'pending',
  PROCESSING = 'processing',
  COMPLETE = 'complete',
  FAILED = 'failed',
}

registerEnumType(UploadStatus, { name: 'UploadStatus' })

@ObjectType()
export class UploadJob {
  @Field(() => ID)
  jobId: string

  @Field()
  fileName: string

  @Field(() => UploadStatus)
  status: UploadStatus

  @Field(() => Int)
  progress: number

  @Field({ nullable: true })
  error?: string
}

@ObjectType()
export class UploadProgress {
  @Field(() => ID)
  jobId: string

  @Field(() => UploadStatus)
  status: UploadStatus

  @Field(() => Int)
  progress: number

  @Field({ nullable: true })
  error?: string
}
