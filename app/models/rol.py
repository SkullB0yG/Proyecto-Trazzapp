from sqlalchemy import String
from sqlalchemy.orm import Mapped, mapped_column
from core.base import Base


class Rol(Base):
    __tablename__ = "rol"
    id_rol: Mapped[int] = mapped_column(primary_key=True)
    nombre_rol: Mapped[str] = mapped_column(String(50), nullable=False)
