from sqlalchemy.orm import DeclarativeBase
from app.database.base import Base

class Base(DeclarativeBase):
    pass

class Employee(Base):
    __tablename__ = "employees"
    
