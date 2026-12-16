from fastapi import APIRouter, Depends, status, Response
from sqlalchemy.ext.asyncio import AsyncSession

from app.features.auth.auth_models import User
from app.core.dependencies import get_db, get_current_user
from app.core.response import ApiResponse

from app.features.auth.auth_repository import AuthRepository
from app.features.auth.auth_schemas import (
    RegisterRequest,
    LoginRequest,
    UserResponse,
    MessageResponse,
)
from app.features.auth.auth_service import AuthService


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


def get_auth_service(
    db: AsyncSession = Depends(get_db),
) -> AuthService:

    repository = AuthRepository(db)

    return AuthService(repository)


@router.post(
    "/register",
    response_model=ApiResponse[UserResponse],
    status_code=status.HTTP_201_CREATED,
)
async def register(
    data: RegisterRequest,
    service: AuthService = Depends(get_auth_service),
):
    user = await service.register(data)

    return ApiResponse(
        status_code=201,
        status_message="Success",
        error_message=None,
        response_data=user,
    )


@router.post(
    "/login",
    response_model=ApiResponse[MessageResponse],
)
async def login(
    data: LoginRequest,
    response: Response,
    service: AuthService = Depends(get_auth_service),
):
    token = await service.login(data)

    response.set_cookie(
        key="access_token",
        value=token,
        httponly=True,
        secure=False,
        samesite="lax",
        max_age=3600 * 24,
    )

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data={"message": "Login successful"},
    )


@router.get(
    "/me",
    response_model=ApiResponse[UserResponse],
)
async def get_me(
    current_user: User = Depends(get_current_user),
):
    """Returns details of currently authenticated user from cookie."""

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data=current_user,
    )


@router.post(
    "/logout",
    response_model=ApiResponse[MessageResponse],
)
async def logout(response: Response):
    """Deletes cookie on logout."""

    response.delete_cookie(
        key="access_token",
        path="/",
        httponly=True,
        samesite="lax",
    )

    return ApiResponse(
        status_code=200,
        status_message="Success",
        error_message=None,
        response_data={"message": "Successfully logged out"},
    )