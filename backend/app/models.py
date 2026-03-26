from pydantic import BaseModel


class Chunk(BaseModel):
    id: int
    text: str
    start_char: int
    end_char: int


class UploadResponse(BaseModel):
    document_id: str
    filename: str
    num_chunks: int
    message: str


class ChatRequest(BaseModel):
    document_id: str
    question: str


class Citation(BaseModel):
    chunk_id: int
    text: str
    location: str


class ChatResponse(BaseModel):
    answer: str
    citations: list[Citation]
