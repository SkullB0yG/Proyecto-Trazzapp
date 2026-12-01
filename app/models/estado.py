from sqlalchemy import String, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from core.base import Base


class Estado(Base):
    __tablename__ = "estado"
    id_estado: Mapped[int] = mapped_column(primary_key=True)
    nombre_estado: Mapped[str] = mapped_column(nullable=False)
