import { Module } from '@nestjs/common'
import { BullModule } from '@nestjs/bull'
import { UploadsResolver } from './uploads.resolver'
import { UploadsProcessor } from './uploads.processor'
import { MinioService } from './minio.service'

@Module({
  imports: [
    BullModule.registerQueue({ name: 'geojson-uploads' }),
  ],
  providers: [UploadsResolver, UploadsProcessor, MinioService],
  exports: [MinioService],
})
export class UploadsModule {}
