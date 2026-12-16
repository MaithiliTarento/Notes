import asyncio
from uuid import UUID
from sqlalchemy import select
from app.features.auth.auth_models import User

# 1. Import Base and ALL models to register relationships
from app.core.database import Base, SessionLocal
from app.features.auth.auth_models import User
from app.features.categories.categories_models import Category
from app.features.notes.notes_models import Note, NoteTag
from app.features.tags.tags_models import Tag



MOCK_USER_ID = UUID("00000000-0000-0000-0000-000000000000")

async def seed():
    async with SessionLocal() as session:
        result = await session.execute(select(User).where(User.id == MOCK_USER_ID))
        user = result.scalar_one_or_none()
        
        if not user:
            mock_user = User(
                id=MOCK_USER_ID,
                email="test@example.com",
                password_hash="dummyhash",
            )
            session.add(mock_user)
            await session.commit()
            print("Successfully inserted mock user!")
        else:
            print("Mock user already exists.")

if __name__ == "__main__":
    asyncio.run(seed())