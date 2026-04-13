import { Module } from '@nestjs/common'
import { ClientsModule, Transport } from '@nestjs/microservices'
import { join } from 'path'
import { SpatialResolver } from './spatial.resolver'

@Module({
  imports: [
    ClientsModule.register([
      {
        name: 'AI_SERVICE',
        transport: Transport.GRPC,
        options: {
          package: 'spatial',
          protoPath: join(process.cwd(), '../../shared/protos/spatial.proto'),
          url: process.env.AI_SERVICE_URL ?? 'localhost:50051',
        },
      },
    ]),
  ],
  providers: [SpatialResolver],
  exports: [ClientsModule],
})
export class GrpcClientModule {}
