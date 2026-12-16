from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_db, get_current_user
from app.core.response import ApiResponse

from app.features.auth.auth_models import User
from app.features.categories.categories_repository import CategoryRepository
from app.features.tags.tags_repository import TagRepository
from app.features.notes.notes_repository import NoteRepository

from app.features.notes.notes_schemas import (
    NoteCreate,
    NoteResponse,
    NoteUpdate,
    PaginatedNotesResponse,
)

from app.features.notes.notes_service import NoteService


router = APIRouter(
    prefix="/notes",
    tags=["Notes"],
)


def get_note_service(
    db: AsyncSession = Depends(get_db),
) -> NoteService:

    note_repo = NoteRepository(db)
    category_repo = CategoryRepository(db)
    tag_repo = TagRepository(db)

    return NoteService(
        note_repo,
        category_repo,
        tag_repo,
    )


@router.post(
    "",
    response_model=ApiResponse[NoteResponse],
    status_code=status.HTTP_201_CREATED,
)
async def create_note(
    data: NoteCreate,
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    try:
        note = await service.create_note(
            user_id=current_user.id,
            data=data,
        )

        return ApiResponse(
            status_code=201,
            status_message="Success",
            error_message=None,
            response_data=note,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )


@router.get(
    "",
    response_model=ApiResponse[PaginatedNotesResponse],
)
async def get_notes(
    category_id: UUID | None = None,
    tag_id: UUID | None = None,
    search: str | None = None,
    page: int = Query(1, ge=1),
    page_size: int = Query(10, ge=1, le=100),
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    notes = await service.get_notes(
        user_id=current_user.id,
        category_id=category_id,
        tag_id=tag_id,
        search=search,
        page=page,
        page_size=page_size,
    )

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data=notes,
    )


# =========================================================
# TRASH
# =========================================================

@router.get(
    "/trash",
    response_model=ApiResponse[list[NoteResponse]],
)
async def get_trash(
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    notes = await service.get_trash(
        user_id=current_user.id,
    )

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data=notes,
    )


@router.patch(
    "/{note_id}/restore",
    response_model=ApiResponse[NoteResponse],
)
async def restore_note(
    note_id: UUID,
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    try:
        note = await service.restore_note(
            note_id=note_id,
            user_id=current_user.id,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=note,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


@router.delete(
    "/{note_id}/permanent",
    response_model=ApiResponse[None],
    status_code=status.HTTP_200_OK,
)
async def delete_note_permanently(
    note_id: UUID,
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    try:
        await service.delete_note_permanently(
            note_id=note_id,
            user_id=current_user.id,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=None,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


# =========================================================
# NORMAL NOTE OPERATIONS
# =========================================================

@router.get(
    "/{note_id}",
    response_model=ApiResponse[NoteResponse],
)
async def get_note(
    note_id: UUID,
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    try:
        note = await service.get_note_response(
            note_id=note_id,
            user_id=current_user.id,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=note,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


@router.put(
    "/{note_id}",
    response_model=ApiResponse[NoteResponse],
)
async def update_note(
    note_id: UUID,
    data: NoteUpdate,
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    try:
        note = await service.update_note(
            note_id=note_id,
            user_id=current_user.id,
            data=data,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=note,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


@router.delete(
    "/{note_id}",
    response_model=ApiResponse[None],
    status_code=status.HTTP_200_OK,
)
async def delete_note(
    note_id: UUID,
    current_user: User = Depends(get_current_user),
    service: NoteService = Depends(get_note_service),
):
    try:
        await service.delete_note(
            note_id=note_id,
            user_id=current_user.id,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=None,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )