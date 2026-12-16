from uuid import UUID

from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy.orm import selectinload
from datetime import datetime, timezone
from app.features.notes.notes_models import Note, NoteTag


class NoteRepository:

    def __init__(self, db: AsyncSession):
        self.db = db

    def _base_query(self):
        """Reusable query loader to ensure category and tag relationships are pre-fetched."""
        return select(Note).options(
            selectinload(Note.category),
            selectinload(Note.note_tags).selectinload(NoteTag.tag),
        )

    async def create(
        self,
        user_id: UUID,
        title: str,
        body: str,
        category_id: UUID | None,
        tag_ids: list[UUID],
    ) -> Note:
        note = Note(
            user_id=user_id,
            title=title,
            body=body,
            category_id=category_id,
        )

        self.db.add(note)
        await self.db.flush()

        for tag_id in tag_ids:
            note_tag = NoteTag(
                note_id=note.id,
                tag_id=tag_id,
            )
            self.db.add(note_tag)

        await self.db.commit()

        # Fetch the note with all relationships eagerly loaded
        fetched_note = await self.get_by_id(
            note_id=note.id,
            user_id=user_id,
        )
        if not fetched_note:
            raise ValueError("Failed to retrieve created note")

        return fetched_note

    async def get_by_id(
        self,
        note_id: UUID,
        user_id: UUID,
    ) -> Note | None:
        stmt = self._base_query().where(
            Note.id == note_id,
            Note.user_id == user_id,
            Note.deleted_at.is_(None),
        )
        result = await self.db.execute(stmt)
        return result.scalar_one_or_none()

    async def get_all(
       self,
       user_id: UUID,
       category_id: UUID | None = None,
       tag_id: UUID | None = None,
       search: str | None = None,
       page: int = 1,
       page_size: int = 10,
) -> tuple[list[Note], int]:

       query = self._base_query().where(
         Note.user_id == user_id,
         Note.deleted_at.is_(None),
    )

    # Filter by category
       if category_id is not None:
        query = query.where(Note.category_id == category_id)

    # Filter by tag
       if tag_id is not None:
        query = query.join(NoteTag).where(NoteTag.tag_id == tag_id)

    # Search in title and body
       if search:
        search_pattern = f"%{search}%"
        query = query.where(
            Note.title.ilike(search_pattern)
            | Note.body.ilike(search_pattern)
        )

    # Count ALL matching notes before pagination
       count_query = query.with_only_columns(
        func.count(func.distinct(Note.id))
    ).order_by(None)

       count_result = await self.db.execute(count_query)
       total = count_result.scalar_one()

    # Calculate how many records to skip
       offset = (page - 1) * page_size

    # Apply pagination AFTER filtering and searching
       query = (
         query
        .order_by(Note.created_at.desc(), Note.id.desc())
        .offset(offset)
        .limit(page_size)
    )

       result = await self.db.execute(query)

       notes = list(result.scalars().unique().all())

       return notes, total

    async def update(
        self,
        note: Note,
        title: str | None,
        body: str | None,
        category_id: UUID | None,
        tag_ids: list[UUID] | None,
    ) -> Note:
        if title is not None:
            note.title = title

        if body is not None:
            note.body = body

        if category_id is not None:
            note.category_id = category_id

        if tag_ids is not None:
            note.note_tags.clear()
            for tag_id in tag_ids:
                note.note_tags.append(
                    NoteTag(
                        note_id=note.id,
                        tag_id=tag_id,
                    )
                )

        await self.db.commit()

        fetched_note = await self.get_by_id(
            note_id=note.id,
            user_id=note.user_id,
        )
        if not fetched_note:
            raise ValueError("Failed to retrieve updated note")

        return fetched_note

    async def delete(self, note: Note) -> None:
       note.deleted_at = datetime.now(timezone.utc)
       await self.db.commit()

    async def get_trash(self, user_id: UUID) -> list[Note]:
       query = self._base_query().where(
           Note.user_id == user_id,
           Note.deleted_at.is_not(None),
    )

       result = await self.db.execute(query)

       return list(result.scalars().unique().all())

    
    async def restore(self, note: Note) -> Note:
       note.deleted_at = None

       await self.db.commit()

       return await self.get_by_id(
           note_id=note.id,
           user_id=note.user_id,
    )

    async def delete_permanently(self, note: Note) -> None:
       await self.db.delete(note)
       await self.db.commit()

    async def get_deleted_by_id(
       self,
       note_id: UUID,
       user_id: UUID,
) -> Note | None:
       stmt = self._base_query().where(
           Note.id == note_id,
           Note.user_id == user_id,
           Note.deleted_at.is_not(None),
    )

       result = await self.db.execute(stmt)

       return result.scalar_one_or_none()