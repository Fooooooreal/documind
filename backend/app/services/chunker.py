"""Text chunking with overlap and sentence-boundary awareness."""

import re

from app.models import Chunk

_SENTENCE_BOUNDARY = re.compile(r"(?<=[.!?\n])\s+")


def _find_break_point(text: str, target: int) -> int:
    """Find the best break point near *target* in *text*.

    Prefers sentence boundaries (. ! ? or newline followed by whitespace).
    Falls back to the last whitespace before *target*, or *target* itself.
    """
    # Search within a window around the target for a sentence boundary.
    window_start = max(0, target - 200)
    window = text[window_start:target]

    # Look for the last sentence boundary in the window.
    for match in _SENTENCE_BOUNDARY.finditer(window):
        best = window_start + match.end()
    else:
        # Check if we actually found one (the loop variable persists).
        pass

    # Re-scan properly: collect all matches.
    boundaries = [
        window_start + m.end() for m in _SENTENCE_BOUNDARY.finditer(window)
    ]
    if boundaries:
        return boundaries[-1]

    # Fall back to last whitespace before target.
    last_space = text.rfind(" ", window_start, target)
    if last_space != -1:
        return last_space + 1

    return target


def chunk_text(
    text: str,
    chunk_size: int = 1000,
    overlap: int = 200,
) -> list[Chunk]:
    """Split *text* into overlapping chunks of approximately *chunk_size* characters.

    Each chunk overlaps with the previous one by *overlap* characters.
    Breaks are placed at sentence boundaries when possible.

    Returns a list of ``Chunk`` objects with sequential ids and character offsets
    into the original text.
    """
    if not text:
        return []

    chunks: list[Chunk] = []
    start = 0
    chunk_id = 1
    text_len = len(text)

    while start < text_len:
        end = start + chunk_size

        if end >= text_len:
            # Last chunk: take the remainder.
            end = text_len
        else:
            # Try to break at a sentence boundary.
            end = _find_break_point(text, end)

        chunk_text_slice = text[start:end].strip()
        if chunk_text_slice:
            chunks.append(
                Chunk(
                    id=chunk_id,
                    text=chunk_text_slice,
                    start_char=start,
                    end_char=end,
                )
            )
            chunk_id += 1

        # Advance with overlap.
        next_start = end - overlap
        if next_start <= start:
            # Ensure forward progress.
            next_start = end
        start = next_start

    return chunks
