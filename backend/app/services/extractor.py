"""Text extraction from PDF, DOCX, and TXT files."""

import io

from PyPDF2 import PdfReader
from docx import Document


def extract_pdf(file_bytes: bytes) -> str:
    """Extract text from all pages of a PDF file."""
    reader = PdfReader(io.BytesIO(file_bytes))
    pages = [page.extract_text() or "" for page in reader.pages]
    return "\n".join(pages)


def extract_docx(file_bytes: bytes) -> str:
    """Extract text from all paragraphs of a DOCX file."""
    doc = Document(io.BytesIO(file_bytes))
    return "\n".join(paragraph.text for paragraph in doc.paragraphs)


def extract_txt(file_bytes: bytes) -> str:
    """Decode raw bytes as UTF-8 text."""
    return file_bytes.decode("utf-8")


_EXTRACTORS: dict[str, callable] = {
    "application/pdf": extract_pdf,
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document": extract_docx,
    "text/plain": extract_txt,
}

SUPPORTED_TYPES = set(_EXTRACTORS.keys())


def extract_text(file_bytes: bytes, content_type: str) -> str:
    """Dispatch to the correct extractor based on MIME type.

    Raises:
        ValueError: If the content type is unsupported or extraction yields no text.
    """
    extractor = _EXTRACTORS.get(content_type)
    if extractor is None:
        raise ValueError(
            f"Unsupported content type: {content_type}. "
            f"Supported types: {', '.join(sorted(SUPPORTED_TYPES))}"
        )

    text = extractor(file_bytes).strip()
    if not text:
        raise ValueError("Extracted text is empty.")

    return text
