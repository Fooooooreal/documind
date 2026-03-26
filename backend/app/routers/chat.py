from fastapi import APIRouter, HTTPException

from app.models import ChatRequest, ChatResponse
from app.services.ai import ask_question
from app.store import document_store

router = APIRouter(tags=["chat"])


@router.post("/chat", response_model=ChatResponse)
async def chat(request: ChatRequest) -> ChatResponse:
    """Ask a question about an uploaded document and receive a cited answer."""
    document = document_store.get(request.document_id)
    if document is None:
        raise HTTPException(status_code=404, detail="Document not found.")

    return await ask_question(document["chunks"], request.question)
