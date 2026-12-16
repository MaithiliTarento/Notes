from uuid import UUID

from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession

from app.features.categories.categories_models import Category


class CategoryRepository:

    def __init__(self, db: AsyncSession):
        self.db = db

    async def create(
        self,
        user_id: UUID,
        name: str,
    ) -> Category:

        category = Category(
            user_id=user_id,
            name=name,
        )

        self.db.add(category)

        await self.db.commit()
        await self.db.refresh(category)

        return category

    async def get_by_id(
        self,
        category_id: UUID,
        user_id: UUID,
    ) -> Category | None:

        result = await self.db.execute(
            select(Category).where(
                Category.id == category_id,
                Category.user_id == user_id,
            )
        )

        return result.scalar_one_or_none()

    async def get_by_name(
       self,
       user_id: UUID,
       name: str,
    ) -> Category | None:

       result = await self.db.execute(
         select(Category).where(
            Category.user_id == user_id,
            Category.name == name,
         )
       )

       return result.scalar_one_or_none()

    async def get_all(
        self,
        user_id: UUID,
    ) -> list[Category]:

        result = await self.db.execute(
            select(Category)
            .where(Category.user_id == user_id)
            .order_by(Category.name)
        )

        return list(result.scalars().all())

    async def update(
        self,
        category: Category,
        name: str,
    ) -> Category:

        category.name = name

        await self.db.commit()
        await self.db.refresh(category)

        return category

    async def delete(
        self,
        category: Category,
    ) -> None:

        await self.db.delete(category)
        await self.db.commit()