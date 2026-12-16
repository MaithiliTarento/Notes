from datetime import datetime
from uuid import UUID
from pydantic import Field,BaseModel,ConfigDict



class TagCreate(BaseModel):
    name:str=Field(
        min_length=1,
        max_length=50,
    )

class TagUpdate(BaseModel):
    name:str=Field(
            min_length=1,
            max_length=50,
        )

class TagResponse(BaseModel):
    id:UUID
    user_id: UUID
    name: str
    created_at:datetime

    model_config=ConfigDict(from_attributes=True)
