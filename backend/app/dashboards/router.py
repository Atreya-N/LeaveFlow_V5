from fastapi import APIRouter, Depends
from app.models.employee import Employee
from app.auth.dependencies import require_admin, require_manager, require_employee

router = APIRouter(
    tags = ["Dashboards"]
)

@router.get("/admin/dashboard")
def admin_dashboard(
    current_employee: Employee = Depends(require_admin)
):
    return {
        "message": "Welcome to Admin Dashboard",
        "employee_id": current_employee.employee_id,
        "role": current_employee.role
    }