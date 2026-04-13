from llama_index.core import VectorStoreIndex, SimpleDirectoryReader, StorageContext
from llama_index.vector_stores.postgres import PGVectorStore
from app.core.config import settings
import sqlalchemy


class RagService:
    """RAG pipeline for urban planning document search."""

    def __init__(self):
        engine = sqlalchemy.create_engine(settings.DATABASE_URL)
        self.vector_store = PGVectorStore.from_params(
            database=settings.DB_NAME,
            host=settings.DB_HOST,
            password=settings.DB_PASSWORD,
            user=settings.DB_USER,
            table_name="urban_docs_embeddings",
            embed_dim=1536,
        )
        storage_context = StorageContext.from_defaults(vector_store=self.vector_store)
        self.index = VectorStoreIndex.from_vector_store(
            self.vector_store, storage_context=storage_context
        )
        self.query_engine = self.index.as_query_engine(similarity_top_k=5)

    def search(self, query: str) -> str:
        response = self.query_engine.query(query)
        return str(response)

    def index_documents(self, directory: str):
        docs = SimpleDirectoryReader(directory).load_data()
        for doc in docs:
            self.index.insert(doc)
