import logging
import re

from fastapi import HTTPException
from openai import AsyncOpenAI, OpenAIError

from app.config import settings
from app.models import ChatResponse, Chunk, Citation

logger = logging.getLogger(__name__)

client = AsyncOpenAI(
    api_key=settings.DEEPSEEK_API_KEY,
    base_url="https://api.deepseek.com",
)

_MAX_CONTEXT_CHARS = 100_000

_SYSTEM_TEMPLATE = (
    "You are a document analysis assistant. "
    "Answer the user's question based ONLY on the provided document chunks. "
    "Cite sources using [N] notation for every claim, where N is the chunk number. "
    "If the answer cannot be found in the chunks, say so explicitly.\n\n"
    "Document chunks:\n{chunks_text}"
)


def _build_chunks_text(chunks: list[Chunk]) -> tuple[str, list[Chunk]]:
    """Format chunks for the system prompt, respecting the character budget.

    Returns the formatted text and the list of chunks actually included.
    """
    parts: list[str] = []
    included: list[Chunk] = []
    total_chars = 0

    for chunk in chunks:
        entry = f"[{chunk.id}]: {chunk.text}"
        entry_len = len(entry)

        if total_chars + entry_len > _MAX_CONTEXT_CHARS:
            note = (
                "\n\n[Note: Some chunks were omitted because the document "
                "exceeds the maximum context length.]"
            )
            parts.append(note)
            break

        parts.append(entry)
        included.append(chunk)
        total_chars += entry_len

    return "\n\n".join(parts), included


def _parse_citations(answer: str, chunks: list[Chunk]) -> list[Citation]:
    """Extract [N] references from the answer and map to Citation objects."""
    chunk_map = {chunk.id: chunk for chunk in chunks}
    seen: set[int] = set()
    citations: list[Citation] = []

    for match in re.finditer(r"\[(\d+)]", answer):
        chunk_id = int(match.group(1))
        if chunk_id in seen or chunk_id not in chunk_map:
            continue
        seen.add(chunk_id)

        chunk = chunk_map[chunk_id]
        citations.append(
            Citation(
                chunk_id=chunk_id,
                text=chunk.text[:200],
                location=f"Characters {chunk.start_char}-{chunk.end_char}",
            )
        )

    return citations


async def ask_question(chunks: list[Chunk], question: str) -> ChatResponse:
    """Send document chunks and a question to the OpenAI API and return a cited answer."""
    chunks_text, included_chunks = _build_chunks_text(chunks)
    system_prompt = _SYSTEM_TEMPLATE.format(chunks_text=chunks_text)

    try:
        completion = await client.chat.completions.create(
            model="deepseek-chat",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": question},
            ],
            temperature=0.2,
        )
    except OpenAIError as exc:
        logger.error("OpenAI API error: %s", exc)
        raise HTTPException(status_code=502, detail="AI service is temporarily unavailable.") from exc

    answer = completion.choices[0].message.content or ""
    citations = _parse_citations(answer, included_chunks)

    return ChatResponse(answer=answer, citations=citations)
