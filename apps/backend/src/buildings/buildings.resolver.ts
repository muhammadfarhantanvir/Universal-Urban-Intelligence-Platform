import { Resolver, Query, Mutation, Args, ID, Int } from '@nestjs/graphql'
import { UseGuards } from '@nestjs/common'
import { BuildingsService } from './buildings.service'
import { Building, BuildingUpdateInput, DashboardMetrics } from './building.model'
import { JwtAuthGuard } from '../auth/jwt-auth.guard'
import { RolesGuard } from '../auth/roles.guard'
import { Roles } from '../auth/roles.decorator'
import { Role } from '../auth/user.model'

@Resolver(() => Building)
export class BuildingsResolver {
  constructor(private readonly buildingsService: BuildingsService) {}

  @Query(() => Building, { nullable: true })
  @UseGuards(JwtAuthGuard)
  building(@Args('id', { type: () => ID }) id: string): Promise<Building | null> {
    return this.buildingsService.findById(id)
  }

  @Query(() => [Building])
  @UseGuards(JwtAuthGuard)
  searchBuildings(
    @Args('query') query: string,
    @Args('limit', { type: () => Int, nullable: true }) limit?: number,
  ): Promise<Building[]> {
    return this.buildingsService.search(query, limit)
  }

  @Query(() => DashboardMetrics)
  @UseGuards(JwtAuthGuard)
  dashboardMetrics(): Promise<DashboardMetrics> {
    return this.buildingsService.getDashboardMetrics()
  }

  @Mutation(() => Building)
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles(Role.ADMIN, Role.CITY_OFFICIAL)
  updateBuilding(
    @Args('id', { type: () => ID }) id: string,
    @Args('input') input: BuildingUpdateInput,
  ): Promise<Building> {
    return this.buildingsService.update(id, input)
  }
}
