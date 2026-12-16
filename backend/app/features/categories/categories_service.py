from uuid import UUID

from app.features.categories.categories_repository import CategoryRepository
from app.features.categories.categories_schemas import (
    CategoryCreate,
    CategoryUpdate,
)


class CategoryService:

    def __init__(self, repository: CategoryRepository):
        self.repository = repository

    async def create_category(
        self,
        user_id: UUID,
        data: CategoryCreate,
    ):
        existing_category = await self.repository.get_by_name(
            user_id=user_id,
            name=data.name,
        )

        if existing_category:
            raise ValueError("Category already exists")

        return await self.repository.create(
            user_id=user_id,
            name=data.name,
        )

    async def get_category(
        self,
        category_id: UUID,
        user_id: UUID,
    ):
        category = await self.repository.get_by_id(
            category_id=category_id,
            user_id=user_id,
        )

        if category is None:
            raise ValueError("Category not found")

        return category

    async def get_categories(
        self,
        user_id: UUID,
    ):
        return await self.repository.get_all(
            user_id=user_id,
        )

    async def update_category(
        self,
        category_id: UUID,
        user_id: UUID,
        data: CategoryUpdate,
    ):
        category = await self.repository.get_by_id(
            category_id=category_id,
            user_id=user_id,
        )

        if category is None:
            raise ValueError("Category not found")

        return await self.repository.update(
            category=category,
            name=data.name,
        )

    async def delete_category(
        self,
        category_id: UUID,
        user_id: UUID,
    ):
        category = await self.repository.get_by_id(
            category_id=category_id,
            user_id=user_id,
        )

        if category is None:
            raise ValueError("Category not found")

        await self.repository.delete(category)