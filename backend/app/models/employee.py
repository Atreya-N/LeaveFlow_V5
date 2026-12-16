from sqlalchemy import String, Boolean, DateTime, ForeignKey
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.base import Base

class Employee(Base):
    __tablename__ = "employees"
    
    id: Mapped[int] = mapped_column(primary_key=True, index = True)
    employee_id: Mapped[str] = mapped_column(String(20), unique = True, nullable = False, index = True)
    password_hash: Mapped[str] = mapped_column(String(255), nullable = False)
    role = Mapped[str] = mapped_column(String(20), nullable = False, default = "employee")
    manager_id = Mapped[int | None] = mapped_column(ForeignKey("employees.id"), nullable = False)
    manager: Mapped["Employee | None"] = relationship("Employee", remote_side = "Employee.id", back_populates = "team_members")    
    team_members: Mapped[list["Employee"]] = relationship("Employee", back_populates = "manager")
    leave_application: Mapped[List["LeaveApplication"]] = relationship("LeaveApplication", back_populates = "employee")
        