import { Module } from '@nestjs/common'
import { GraphQLModule } from '@nestjs/graphql'
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo'
import { BullModule } from '@nestjs/bull'
import { AuthModule } from './auth/auth.module'
import { BuildingsModule } from './buildings/buildings.module'
import { SensorsModule } from './sensors/sensors.module'
import { UploadsModule } from './uploads/uploads.module'
import { GrpcClientModule } from './grpc/grpc-client.module'
import { DatabaseModule } from './database/database.module'

@Module({
  imports: [
    // GraphQL gateway — single entry point for frontend
    GraphQLModule.forRoot<ApolloDriverConfig>({
      driver: ApolloDriver,
      autoSchemaFile: true,
      sortSchema: true,
      subscriptions: {
        'graphql-ws': true,
        'subscriptions-transport-ws': true,
      },
      context: ({ req }) => ({ req }),
    }),

    // Redis-backed job queue
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST ?? 'localhost',
        port: parseInt(process.env.REDIS_PORT ?? '6379'),
      },
    }),

    DatabaseModule,
    AuthModule,
    BuildingsModule,
    SensorsModule,
    UploadsModule,
    GrpcClientModule,
  ],
})
export class AppModule {}
