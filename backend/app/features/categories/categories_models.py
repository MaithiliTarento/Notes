import uuid
from datetime import datetime

from sqlalchemy import DateTime, ForeignKey, String, UniqueConstraint
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base

from typing import TYPE_CHECKING

if TYPE_CHECKING:
    from app.features.auth.auth_models import User
    from app.features.notes.notes_models import Note    

class Category(Base):
    __tablename__ = "categories"

    id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        primary_key=True,
        default=uuid.uuid4,
        
    )



    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True),
        ForeignKey("users.id", ondelete="CASCADE"),
        nullable=False,
        
    )

    name: Mapped[str] = mapped_column(
        String(100),
        nullable=False,
        
    )

    created_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default="now()",
    )

    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True),
        nullable=False,
        server_default="now()",
        onupdate=lambda: datetime.now(),
    )

    __table_args__ = (
        UniqueConstraint(
            "user_id",
            "name",
            name="uq_categories_user_name",
        ),
    )

    # Relationships
    user: Mapped["User"] = relationship(
        back_populates="categories",
    )

    notes: Mapped[list["Note"]] = relationship(
        back_populates="category",
    )