import { Resolver, Query, Args } from '@nestjs/graphql'
import { UseGuards, Inject, OnModuleInit } from '@nestjs/common'
import { ClientGrpc } from '@nestjs/microservices'
import { firstValueFrom } from 'rxjs'
import { ShadowImpact, NearbyFeature, SearchResult, ShadowAnalysisInput, ProximityInput } from './spatial.model'
import { SpatialServiceClient } from './spatial.interface'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'

@Resolver()
export class SpatialResolver implements OnModuleInit {
  private spatialService: SpatialServiceClient

  constructor(@Inject('AI_SERVICE') private readonly client: ClientGrpc) {}

  onModuleInit() {
    this.spatialService = this.client.getService<SpatialServiceClient>('SpatialService')
  }

  @Query(() => [ShadowImpact])
  @UseGuards(JwtAuthGuard)
  async shadowAnalysis(@Args('input') input: ShadowAnalysisInput): Promise<ShadowImpact[]> {
    const response = await firstValueFrom(
      this.spatialService.getShadowImpact({
        longitude: input.longitude,
        latitude: input.latitude,
        buildingHeight: input.buildingHeight,
        sunAzimuth: input.sunAzimuth,
      })
    )
    return response.impacts
  }

  @Query(() => [NearbyFeature])
  @UseGuards(JwtAuthGuard)
  async proximityFeatures(@Args('input') input: ProximityInput): Promise<NearbyFeature[]> {
    const response = await firstValueFrom(
      this.spatialService.getProximityFeatures({
        longitude: input.longitude,
        latitude: input.latitude,
        radiusMeters: input.radiusMeters,
        featureType: input.featureType,
      })
    )
    return response.features
  }

  @Query(() => SearchResult)
  @UseGuards(JwtAuthGuard)
  async urbanSearch(
    @Args('query') query: string,
    @Args('topK', { defaultValue: 5 }) topK: number,
  ): Promise<SearchResult> {
    return firstValueFrom(this.spatialService.searchDocuments({ query, topK }))
  }
}
