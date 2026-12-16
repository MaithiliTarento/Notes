from fastapi import HTTPException, status

from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)

from app.features.auth.auth_repository import AuthRepository
from app.features.auth.auth_schemas import (
    RegisterRequest,
    LoginRequest,
    UserResponse,
    MessageResponse,
)


class AuthService:

    def __init__(self, repository: AuthRepository):
        self.repository = repository

    async def register(
        self,
        data: RegisterRequest,
    ) -> UserResponse:

        existing_user = await self.repository.get_by_email(
            data.email
        )

        if existing_user:
            raise HTTPException(
                status_code=status.HTTP_409_CONFLICT,
                detail="Email already registered",
            )

        hashed_password = hash_password(
            data.password
        )

        user = await self.repository.create(
            email=data.email,
            password_hash=hashed_password,
        )

        return UserResponse.model_validate(user)

    async def login(
        self,
        data: LoginRequest,
    ) -> str:

        user = await self.repository.get_by_email(
            data.email
        )

        if not user:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        password_valid = verify_password(
            data.password,
            user.password_hash,
        )

        if not password_valid:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid email or password",
            )

        access_token = create_access_token(
            str(user.id)
        )

        return access_token