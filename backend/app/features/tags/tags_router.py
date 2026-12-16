from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_db, get_current_user
from app.core.response import ApiResponse

from app.features.auth.auth_models import User
from app.features.tags.tags_repository import TagRepository
from app.features.tags.tags_schemas import (
    TagCreate,
    TagResponse,
    TagUpdate,
)
from app.features.tags.tags_service import TagService


router = APIRouter(
    prefix="/tags",
    tags=["Tags"],
)


def get_tag_service(
    db: AsyncSession = Depends(get_db),
) -> TagService:

    repository = TagRepository(db)

    return TagService(repository)


@router.post(
    "",
    response_model=ApiResponse[TagResponse],
    status_code=status.HTTP_201_CREATED,
)
async def create_tag(
    data: TagCreate,
    current_user: User = Depends(get_current_user),
    service: TagService = Depends(get_tag_service),
):
    try:
        tag = await service.create_tag(
            user_id=current_user.id,
            data=data,
        )

        return ApiResponse(
            status_code=201,
            status_message="Success",
            error_message=None,
            response_data=tag,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        )


@router.get(
    "",
    response_model=ApiResponse[list[TagResponse]],
)
async def get_tags(
    current_user: User = Depends(get_current_user),
    service: TagService = Depends(get_tag_service),
):
    tags = await service.get_tags(
        user_id=current_user.id
    )

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data=tags,
    )


@router.get(
    "/{tag_id}",
    response_model=ApiResponse[TagResponse],
)
async def get_tag(
    tag_id: UUID,
    current_user: User = Depends(get_current_user),
    service: TagService = Depends(get_tag_service),
):
    try:
        tag = await service.get_tag(
            tag_id=tag_id,
            user_id=current_user.id,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=tag,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


@router.put(
    "/{tag_id}",
    response_model=ApiResponse[TagResponse],
)
async def update_tag(
    tag_id: UUID,
    data: TagUpdate,
    current_user: User = Depends(get_current_user),
    service: TagService = Depends(get_tag_service),
):
    try:
        tag = await service.update_tag(
            tag_id=tag_id,
            user_id=current_user.id,
            data=data,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=tag,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail=str(exc),
        )


@router.delete(
    "/{tag_id}",
    response_model=ApiResponse[None],
    status_code=status.HTTP_200_OK,
)
async def delete_tag(
    tag_id: UUID,
    current_user: User = Depends(get_current_user),
    service: TagService = Depends(get_tag_service),
):
    try:
        await service.delete_tag(
            tag_id=tag_id,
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