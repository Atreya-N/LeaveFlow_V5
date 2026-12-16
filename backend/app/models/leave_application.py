from sqlalchemy import String, ForeignKey, Date, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from datetime import date, datetime 

from app.database.base import Base

class LeaveApplication(Base):
    __tablename__ = "leave_application"
    
    id: Mapped[int] = mapped_column(primary_key= True, index = True)
    employee_id: Mapped[int] = mapped_column(ForeignKey("employees.id"), nullable = False, index = True)
    leave_type: Mapped[str] = mapped_column(String(30), nullable = False)
    start_date: Mapped[date] = mapped_column(Date, nullable = False)
    end_date: Mapped[date] = mapped_column(Date, nullable = False)
    reason: Mapped[str] = mapped_column(Text, nullable = False)
    status: Mapped[str] = mapped_column(String(20), nullable = False, default = "pending")
    submitted_at: Mapped[datetime] = mapped_column(default = datetime.utcnow, nullable = False)
    employee: Mapped["Employee"] = relationship("Employee", back_populates = "leave_application")