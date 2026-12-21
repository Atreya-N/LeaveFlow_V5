from fastapi import APIRouter, Depends
from app.models.employee import Employee
from app.auth.dependencies import require_admin, require_manager, require_employee
from sqlalchemy.orm import Session
from sqlalchemy import select, func
from app.database.session import get_db
from app.models.leave_application import LeaveApplication

router = APIRouter(
    tags = ["Dashboards"]
)

@router.get("/admin/dashboard")
def admin_dashboard(
    current_employee: Employee = Depends(require_admin),
    db: Session = Depends(get_db)
):
    total_employees = db.scalar(
        select(func.count())
        .select_from(Employee)
        .where(Employee.role == "employee")
    )
    total_managers = db.scalar(
        select(func.count())
        .select_from(Employee)
        .where(Employee.role == "manager")
    )
    total_admins = db.scalar(
        select(func.count())
        .select_from(Employee)
        .where(Employee.role == "admin")
    )
    total_leave_requests = db.scalar(
        select(func.count()).select_from(LeaveApplication)
    )
    return {
        "message": "Welcome to Admin Dashboard",
        "employee_id": current_employee.employee_id,
        "role": current_employee.role,
        "total_employees": total_employees,
        "total_managers": total_managers,
        "total_admins": total_admins,
        "total_leave_requests": total_leave_requests,
    }