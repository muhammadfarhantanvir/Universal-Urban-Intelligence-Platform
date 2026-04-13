import { Injectable, OnModuleInit, Logger } from '@nestjs/common'
import * as Minio from 'minio'
import { Readable } from 'stream'

const BUCKET = 'urban-uploads'

@Injectable()
export class MinioService implements OnModuleInit {
  private readonly logger = new Logger(MinioService.name)
  private readonly client: Minio.Client

  constructor() {
    this.client = new Minio.Client({
      endPoint: process.env.MINIO_ENDPOINT ?? 'localhost',
      port: parseInt(process.env.MINIO_PORT ?? '9000'),
      useSSL: false,
      accessKey: process.env.MINIO_ACCESS_KEY ?? 'urban_admin',
      secretKey: process.env.MINIO_SECRET_KEY ?? 'urban_pass',
    })
  }

  async onModuleInit() {
    try {
      const exists = await this.client.bucketExists(BUCKET)
      if (!exists) {
        await this.client.makeBucket(BUCKET, 'eu-central-1')
        this.logger.log(`Bucket '${BUCKET}' created`)
      }
    } catch (err) {
      this.logger.warn(`MinIO init failed (is it running?): ${err.message}`)
    }
  }

  async putObject(key: string, stream: Readable, size: number, contentType: string): Promise<void> {
    await this.client.putObject(BUCKET, key, stream, size, { 'Content-Type': contentType })
  }

  async getObject(key: string): Promise<Readable> {
    return this.client.getObject(BUCKET, key)
  }

  async removeObject(key: string): Promise<void> {
    return this.client.removeObject(BUCKET, key)
  }

  getPresignedUrl(key: string, expiry = 3600): Promise<string> {
    return this.client.presignedGetObject(BUCKET, key, expiry)
  }
}
