from uuid import UUID
from app.features.tags.tags_repository import TagRepository
from app.features.tags.tags_schemas import TagCreate, TagUpdate


class TagService:

    def __init__(self, repository: TagRepository):
        self.repository = repository

    async def create_tag(
        self,
        user_id: UUID,
        data: TagCreate,
    ):
        existing_tag = await self.repository.get_by_name(
            user_id=user_id,
            name=data.name,
        )

        if existing_tag:
            raise ValueError("Tag already exists")

        return await self.repository.create(
            user_id=user_id,
            name=data.name,
        )

    async def get_tag(
        self,
        tag_id: UUID,
        user_id: UUID,
    ):
        tag = await self.repository.get_by_id(
            tag_id=tag_id,
            user_id=user_id,
        )

        if tag is None:
            raise ValueError("Tag not found")

        return tag

    async def get_tags(
        self,
        user_id: UUID,
    ):
        return await self.repository.get_all(user_id=user_id)

    async def update_tag(
        self,
        tag_id: UUID,
        user_id: UUID,
        data: TagUpdate,
    ):
        tag = await self.repository.get_by_id(
            tag_id=tag_id,
            user_id=user_id,
        )

        if tag is None:
            raise ValueError("Tag not found")

        existing_tag = await self.repository.get_by_name(
            user_id=user_id,
            name=data.name,
        )
        if existing_tag and existing_tag.id != tag_id:
            raise ValueError("Tag with this name already exists")

        return await self.repository.update(
            tag=tag,
            name=data.name,
        )

    async def delete_tag(
        self,
        tag_id: UUID,
        user_id: UUID,
    ):
        tag = await self.repository.get_by_id(
            tag_id=tag_id,
            user_id=user_id,
        )

        if tag is None:
            raise ValueError("Tag not found")

        await self.repository.delete(tag)