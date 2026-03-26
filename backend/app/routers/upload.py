"""Upload endpoint for document ingestion."""

import uuid

from fastapi import APIRouter, HTTPException, UploadFile

from app.config import settings
from app.models import UploadResponse
from app.services.chunker import chunk_text
from app.services.extractor import SUPPORTED_TYPES, extract_text
from app.store import document_store

router = APIRouter(tags=["upload"])

_MAX_FILE_BYTES = settings.MAX_FILE_SIZE_MB * 1024 * 1024


@router.post("/upload", response_model=UploadResponse)
async def upload_document(file: UploadFile) -> UploadResponse:
    """Accept a document upload, extract text, chunk it, and store the result."""

    # --- Validate content type ---
    if file.content_type not in SUPPORTED_TYPES:
        raise HTTPException(
            status_code=400,
            detail=(
                f"Unsupported file type: {file.content_type}. "
                f"Accepted types: {', '.join(sorted(SUPPORTED_TYPES))}"
            ),
        )

    # --- Read and validate size ---
    file_bytes = await file.read()
    if len(file_bytes) > _MAX_FILE_BYTES:
        raise HTTPException(
            status_code=413,
            detail=f"File exceeds maximum size of {settings.MAX_FILE_SIZE_MB} MB.",
        )

    # --- Extract text ---
    try:
        text = extract_text(file_bytes, file.content_type)
    except ValueError as exc:
        raise HTTPException(status_code=400, detail=str(exc))

    # --- Chunk ---
    chunks = chunk_text(text, chunk_size=settings.CHUNK_SIZE, overlap=settings.CHUNK_OVERLAP)

    # --- Store ---
    document_id = str(uuid.uuid4())
    document_store.add(document_id, file.filename, chunks)

    return UploadResponse(
        document_id=document_id,
        filename=file.filename,
        num_chunks=len(chunks),
        message="Document uploaded and processed successfully.",
    )
