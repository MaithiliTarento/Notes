from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.ext.asyncio import AsyncSession

from app.core.dependencies import get_db, get_current_user
from app.core.response import ApiResponse

from app.features.auth.auth_models import User
from app.features.categories.categories_repository import CategoryRepository
from app.features.categories.categories_schemas import (
    CategoryCreate,
    CategoryResponse,
    CategoryUpdate,
)
from app.features.categories.categories_service import CategoryService


router = APIRouter(
    prefix="/categories",
    tags=["Categories"],
)


def get_category_service(
    db: AsyncSession = Depends(get_db),
) -> CategoryService:

    repository = CategoryRepository(db)

    return CategoryService(repository)


@router.post(
    "",
    response_model=ApiResponse[CategoryResponse],
    status_code=status.HTTP_201_CREATED,
)
async def create_category(
    data: CategoryCreate,
    current_user: User = Depends(get_current_user),
    service: CategoryService = Depends(get_category_service),
):
    try:
        category = await service.create_category(
            user_id=current_user.id,
            data=data,
        )

        return ApiResponse(
            status_code=201,
            status_message="Success",
            error_message=None,
            response_data=category,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_409_CONFLICT,
            detail=str(exc),
        )


@router.get(
    "",
    response_model=ApiResponse[list[CategoryResponse]],
)
async def get_categories(
    current_user: User = Depends(get_current_user),
    service: CategoryService = Depends(get_category_service),
):
    categories = await service.get_categories(
        user_id=current_user.id
    )

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data=categories,
    )


@router.get(
    "/{category_id}",
    response_model=ApiResponse[CategoryResponse],
)
async def get_category(
    category_id: UUID,
    current_user: User = Depends(get_current_user),
    service: CategoryService = Depends(get_category_service),
):
    try:
        category = await service.get_category(
            category_id=category_id,
            user_id=current_user.id,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=category,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


@router.put(
    "/{category_id}",
    response_model=ApiResponse[CategoryResponse],
)
async def update_category(
    category_id: UUID,
    data: CategoryUpdate,
    current_user: User = Depends(get_current_user),
    service: CategoryService = Depends(get_category_service),
):
    try:
        category = await service.update_category(
            category_id=category_id,
            user_id=current_user.id,
            data=data,
        )

        return ApiResponse(
            status_code=200,
            status_message="Success",
            error_message=None,
            response_data=category,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail=str(exc),
        )


@router.delete(
    "/{category_id}",
    response_model=ApiResponse[None],
    status_code=status.HTTP_200_OK,
)
async def delete_category(
    category_id: UUID,
    current_user: User = Depends(get_current_user),
    service: CategoryService = Depends(get_category_service),
):
    try:
        await service.delete_category(
            category_id=category_id,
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