from sqlalchemy import String, Boolean, DateTime
from sqlalchemy.orm import Mapped, mapped_column
from app.database.base import Base

class Employee(Base):
    __tablename__ = "employees"