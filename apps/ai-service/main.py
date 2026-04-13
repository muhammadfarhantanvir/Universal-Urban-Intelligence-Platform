import asyncio
import grpc
from concurrent import futures
from app.grpc import spatial_pb2_grpc
from app.services.spatial_service import SpatialServicer
from app.services.rag_service import RagService

def serve():
    server = grpc.server(futures.ThreadPoolExecutor(max_workers=10))
    spatial_pb2_grpc.add_SpatialServiceServicer_to_server(SpatialServicer(), server)
    server.add_insecure_port('[::]:50051')
    server.start()
    print("gRPC server running on port 50051")
    server.wait_for_termination()

if __name__ == '__main__':
    serve()
