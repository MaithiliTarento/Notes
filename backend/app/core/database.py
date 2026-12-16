from sqlalchemy.ext.asyncio import (
    AsyncSession,
    async_sessionmaker,
    create_async_engine,
)
from sqlalchemy.orm import DeclarativeBase
from app.core.config import settings


#create engine

engine=create_async_engine(
    settings.database_url,
    echo=False,            #logs off
    pool_pre_ping=True,    #checks connection alive or not 
)

#create session

SessionLocal=async_sessionmaker(
  bind=engine,
  class_=AsyncSession,
  expire_on_commit=False,   #to prevent lazy loading
 )

class Base(DeclarativeBase):
    pass