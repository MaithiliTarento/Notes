from datetime import datetime
from uuid import UUID

from pydantic import BaseModel, ConfigDict, Field


class NoteCreate(BaseModel):
    title: str = Field(min_length=1, max_length=200)
    body: str
    category_id: UUID | None = None
    tag_ids: list[UUID] = Field(default_factory=list)


class NoteUpdate(BaseModel):
    title: str | None = Field(
        default=None,
        min_length=1,
        max_length=200,
    )
    body: str | None = None
    category_id: UUID | None = None
    tag_ids: list[UUID] | None = None


class NoteResponse(BaseModel):
    id: UUID
    user_id: UUID
    title: str
    body: str

    category_id: UUID | None
    category_name: str | None

    tag_ids: list[UUID]
    tag_names: list[str]

    created_at: datetime
    updated_at: datetime

    model_config = ConfigDict(from_attributes=True)


class PaginatedNotesResponse(BaseModel):
    notes: list[NoteResponse]
    total: int
    page: int
    page_size: int
    total_pages: int