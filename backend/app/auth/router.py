from fastapi import APIRouter, Depends, HTTPException
from app.auth.schemas import LoginRequest, LoginResponse
from app.database.session import get_db
from app.models.employee import Employee
from sqlalchemy import select
from app.security.password import verify_password
from app.security.token import create_access_token
from app.auth.dependencies import require_admin

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post("/login", response_model = LoginResponse)
def login(credentials: LoginRequest, db = Depends(get_db)):
    statement = select(Employee).where(
        Employee.employee_id == credentials.employee_id
    )
    
    result = db.execute(statement)
    employee = result.scalar_one_or_none()
    if employee is None:
        raise HTTPException(
            status_code = 401,
            detail = "Invalid employee ID or password"
        )
    
    if not verify_password(credentials.password, employee.password_hash):
        raise HTTPException(
            status_code=401,
            detail="Invalid employee ID or password"
        )
    
    access_token = create_access_token(
        employee.employee_id,
        employee.role
    )
        
    return {
        "access_token": access_token,
        "token_type": "bearer",
        "employee_id": employee.employee_id,
        "role": employee.role
    }