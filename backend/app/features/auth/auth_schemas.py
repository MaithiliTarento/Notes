from pydantic import BaseModel, ConfigDict, EmailStr, Field
from uuid import UUID
from datetime import datetime


class RegisterRequest(BaseModel):
    email: EmailStr = Field(
        max_length=255,
    )

    password: str = Field(
        min_length=8,
    )


class UserResponse(BaseModel):
    id: UUID
    email: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)


class LoginRequest(BaseModel):
    email: EmailStr = Field(
        max_length=255,
    )

    password: str = Field(
        min_length=8,
    )


class MessageResponse(BaseModel):
    message: str