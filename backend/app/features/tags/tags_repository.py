from uuid import UUID
from sqlalchemy import select
from sqlalchemy.ext.asyncio import AsyncSession
from app.features.tags.tags_models import Tag

class TagRepository:

    def __init__(self,db:AsyncSession):
     self.db=db

    async def create(
      self,
      user_id:UUID,
      name:str,
)->Tag:
       tag=Tag(
           user_id=user_id,
           name=name,
       )
       self.db.add(tag)
       await self.db.commit()
       await self.db.refresh(tag)
       return tag
    async def get_by_ids(
       self,
       tag_ids: list[UUID],
       user_id: UUID,
) -> list[Tag]:

        if not tag_ids:
           return []

        result = await self.db.execute(
        select(Tag).where(
            Tag.id.in_(tag_ids),
            Tag.user_id == user_id,
        )
    )

        return list(result.scalars().all())

    async def get_by_id(
        self,
        tag_id:UUID,
        user_id:UUID,
 )->Tag|None:
    
        result=await self.db.execute(
            select(Tag).where(
            Tag.id==tag_id,
            Tag.user_id==user_id,
        )
    )
        return result.scalar_one_or_none()

    async def get_by_name(
        self,
        user_id: UUID,
        name: str,
    ) -> Tag | None:
        result = await self.db.execute(
            select(Tag).where(
                Tag.user_id == user_id,
                Tag.name == name,
            )
        )
        return result.scalar_one_or_none()

    async def get_all(
        self,
        user_id: UUID,
    ) -> list[Tag]:
        result = await self.db.execute(
            select(Tag)
            .where(Tag.user_id == user_id)
            .order_by(Tag.name)
        )
        return list(result.scalars().all())

    async def update(
        self,
        tag: Tag,
        name: str,
    ) -> Tag:
        tag.name = name
        await self.db.commit()
        await self.db.refresh(tag)
        return tag

    async def delete(
        self,
        tag: Tag,
    ) -> None:
        await self.db.delete(tag)
        await self.db.commit()
