from app.grpc import spatial_pb2, spatial_pb2_grpc
from app.db.postgis import get_db_session
from sqlalchemy import text


class SpatialServicer(spatial_pb2_grpc.SpatialServiceServicer):

    def GetShadowImpact(self, request, context):
        """Calculate shadow cast by a new building on surrounding parcels."""
        with get_db_session() as session:
            result = session.execute(text("""
                SELECT parcel_id, ST_Area(
                    ST_Intersection(
                        shadow_polygon(:lng, :lat, :height, :azimuth),
                        geometry
                    )
                ) AS shadow_area
                FROM parcels
                WHERE ST_DWithin(geometry::geography, ST_MakePoint(:lng, :lat)::geography, 500)
            """), {
                'lng': request.longitude,
                'lat': request.latitude,
                'height': request.building_height,
                'azimuth': request.sun_azimuth,
            })
            impacts = [
                spatial_pb2.ShadowImpact(parcel_id=row.parcel_id, shadow_area_m2=row.shadow_area)
                for row in result
            ]
        return spatial_pb2.ShadowImpactResponse(impacts=impacts)

    def GetProximityFeatures(self, request, context):
        """Find features (schools, hospitals, etc.) within a radius."""
        with get_db_session() as session:
            result = session.execute(text("""
                SELECT id, name, feature_type,
                    ST_Distance(geometry::geography, ST_MakePoint(:lng, :lat)::geography) AS distance_m
                FROM urban_features
                WHERE feature_type = :feature_type
                  AND ST_DWithin(geometry::geography, ST_MakePoint(:lng, :lat)::geography, :radius_m)
                ORDER BY distance_m
            """), {
                'lng': request.longitude,
                'lat': request.latitude,
                'radius_m': request.radius_meters,
                'feature_type': request.feature_type,
            })
            features = [
                spatial_pb2.NearbyFeature(id=row.id, name=row.name, distance_m=row.distance_m)
                for row in result
            ]
        return spatial_pb2.ProximityResponse(features=features)
