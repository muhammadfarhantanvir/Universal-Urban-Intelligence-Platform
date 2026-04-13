from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    DATABASE_URL: str = "postgresql://urban_user:urban_pass@localhost:5432/urban_db"
    DB_HOST: str = "localhost"
    DB_NAME: str = "urban_db"
    DB_USER: str = "urban_user"
    DB_PASSWORD: str = "urban_pass"
    MINIO_ENDPOINT: str = "localhost:9000"
    MINIO_ACCESS_KEY: str = "urban_admin"
    MINIO_SECRET_KEY: str = "urban_pass"
    GRPC_PORT: int = 50051

    class Config:
        env_file = ".env"


settings = Settings()
