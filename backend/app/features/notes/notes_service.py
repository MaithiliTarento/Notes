from uuid import UUID

from app.features.notes.notes_models import Note
from app.features.notes.notes_repository import NoteRepository
from app.features.notes.notes_schemas import (
    NoteCreate,
    NoteResponse,
    NoteUpdate,
    PaginatedNotesResponse,
)
from app.features.categories.categories_repository import CategoryRepository
from app.features.tags.tags_repository import TagRepository


class NoteService:

    def __init__(
        self,
        repository: NoteRepository,
        category_repository: CategoryRepository,
        tag_repository: TagRepository,
    ):
        self.repository = repository
        self.category_repository = category_repository
        self.tag_repository = tag_repository

    async def create_note(
        self,
        user_id: UUID,
        data: NoteCreate,
    ):
        # Validate category
        if data.category_id:
            category = await self.category_repository.get_by_id(
                category_id=data.category_id,
                user_id=user_id,
            )

            if not category:
                raise ValueError("Invalid category_id")

        # Validate tags
        if data.tag_ids:
            tags = await self.tag_repository.get_by_ids(
                tag_ids=data.tag_ids,
                user_id=user_id,
            )

            if len(tags) != len(set(data.tag_ids)):
                raise ValueError("One or more tag_ids are invalid")

        # Create note
        note = await self.repository.create(
            user_id=user_id,
            title=data.title,
            body=data.body,
            category_id=data.category_id,
            tag_ids=data.tag_ids,
        )

        return self._to_response(note)

    async def get_notes(
       self,
       user_id: UUID,
       category_id: UUID | None = None,
       tag_id: UUID | None = None,
       search: str | None = None,
       page: int = 1,
       page_size: int = 10,
) -> PaginatedNotesResponse:

       notes, total = await self.repository.get_all(
          user_id=user_id,
          category_id=category_id,
          tag_id=tag_id,
          search=search,
          page=page,
          page_size=page_size,
    )

       total_pages = (total + page_size - 1) // page_size

       return PaginatedNotesResponse(
          notes=[self._to_response(note) for note in notes],
          total=total,
          page=page,
          page_size=page_size,
          total_pages=total_pages,
    )

    async def get_note(
        self,
        note_id: UUID,
        user_id: UUID,
    ):
        note = await self.repository.get_by_id(
            note_id=note_id,
            user_id=user_id,
        )

        if not note:
            raise ValueError("Note not found")

        return note

    async def update_note(
        self,
        note_id: UUID,
        user_id: UUID,
        data: NoteUpdate,
    ):
        note = await self.get_note(
            note_id=note_id,
            user_id=user_id,
        )

        # Validate category
        if data.category_id is not None:
            category = await self.category_repository.get_by_id(
                category_id=data.category_id,
                user_id=user_id,
            )

            if not category:
                raise ValueError("Invalid category_id")

        # Validate tags
        if data.tag_ids is not None:
            tags = await self.tag_repository.get_by_ids(
                tag_ids=data.tag_ids,
                user_id=user_id,
            )

            if len(tags) != len(set(data.tag_ids)):
                raise ValueError("One or more tag_ids are invalid")

        updated_note = await self.repository.update(
            note=note,
            title=data.title,
            body=data.body,
            category_id=data.category_id,
            tag_ids=data.tag_ids,
        )

        return self._to_response(updated_note)

    async def delete_note(
        self,
        note_id: UUID,
        user_id: UUID,
    ):
        note = await self.get_note(
            note_id=note_id,
            user_id=user_id,
        )

        await self.repository.delete(note)

    # -------------------------
    # TRASH
    # -------------------------

    async def get_trash(
        self,
        user_id: UUID,
    ) -> list[NoteResponse]:

        notes = await self.repository.get_trash(
            user_id=user_id,
        )

        return [self._to_response(note) for note in notes]

    async def restore_note(
        self,
        note_id: UUID,
        user_id: UUID,
    ) -> NoteResponse:

        note = await self.repository.get_deleted_by_id(
            note_id=note_id,
            user_id=user_id,
        )

        if not note:
            raise ValueError("Trashed note not found")

        restored_note = await self.repository.restore(note)

        return self._to_response(restored_note)

    async def delete_note_permanently(
        self,
        note_id: UUID,
        user_id: UUID,
    ) -> None:

        note = await self.repository.get_deleted_by_id(
            note_id=note_id,
            user_id=user_id,
        )

        if not note:
            raise ValueError("Trashed note not found")

        await self.repository.delete_permanently(note)

    def _to_response(
        self,
        note: Note,
    ) -> NoteResponse:

        return NoteResponse(
            id=note.id,
            user_id=note.user_id,
            title=note.title,
            body=note.body,

            category_id=note.category_id,

            category_name=(
                note.category.name
                if note.category
                else None
            ),

            tag_ids=[
                note_tag.tag_id
                for note_tag in note.note_tags
            ],

            tag_names=[
                note_tag.tag.name
                for note_tag in note.note_tags
            ],

            created_at=note.created_at,
            updated_at=note.updated_at,
        )

    async def get_note_response(
        self,
        note_id: UUID,
        user_id: UUID,
    ) -> NoteResponse:

        note = await self.get_note(
            note_id=note_id,
            user_id=user_id,
        )

        return self._to_response(note)