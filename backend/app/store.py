from datetime import datetime, timezone
from typing import Any, TypedDict

from app.models import Chunk


class DocumentRecord(TypedDict):
    filename: str
    chunks: list[Chunk]
    created_at: datetime


class DocumentStore:
    def __init__(self) -> None:
        self._documents: dict[str, DocumentRecord] = {}

    def add(self, doc_id: str, filename: str, chunks: list[Chunk]) -> None:
        self._documents[doc_id] = {
            "filename": filename,
            "chunks": chunks,
            "created_at": datetime.now(timezone.utc),
        }

    def get(self, doc_id: str) -> DocumentRecord | None:
        return self._documents.get(doc_id)

    def exists(self, doc_id: str) -> bool:
        return doc_id in self._documents


document_store = DocumentStore()
