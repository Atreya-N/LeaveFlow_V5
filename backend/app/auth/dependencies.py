from fastapi import Depends, HTTPException, Cookie
from fastapi.security import OAuth2PasswordBearer
from app.security.token import verify_access_token

from sqlalchemy.orm import Session
from sqlalchemy import select

from app.database.session import get_db
from app.models.employee import Employee

oauth2_scheme = OAuth2PasswordBearer(tokenUrl = "/auth/login")

def get_token_payload(
    token: str | None = Cookie(default = None , alias = "access_token")
    ) -> dict:
    
    if token is None:
        raise HTTPException(
            status_code = 401,
            detail = "Authentication required"
        )
    try:
        payload = verify_access_token(token)
        return payload

    except ValueError:
        raise HTTPException(
            status_code=401,
            detail="Invalid or expired token",
            headers={"WWW-Authenticate": "Bearer"}
        )


def get_current_employee(
    payload: dict = Depends(get_token_payload),
    db: Session = Depends(get_db)
) -> Employee:
    employee_id = payload.get("sub")

    if employee_id is None:
        raise HTTPException(
            status_code=401,
            detail="Invalid authentication token"
        )
    
    statement = select(Employee).where(
        Employee.employee_id == employee_id
    )
    
    employee = db.execute(statement).scalar_one_or_none()
    
    if employee is None:
        raise HTTPException(
            status_code = 401,
            detail = "Employee account not found"
        )
        
    return employee

def require_admin(
    current_employee: Employee = Depends(get_current_employee)
) -> Employee:
    if current_employee.role != "admin":
        raise HTTPException(
            status_code = 403,
            detail = "Admin access required"
        )
    
    return current_employee

def require_manager(
    current_employee: Employee = Depends(get_current_employee)
) -> Employee:
    if current_employee.role != "manager":
        raise HTTPException(
            status_code = 403,
            detail = "Manager access required"
        )
    
    return current_employee

def require_employee(
    current_employee: Employee = Depends(get_current_employee)
) -> Employee:
    if current_employee.role != "employee":
        raise HTTPException(
            status_code = 403,
            detail = "Employee access required"
        )
    
    return current_employee
    