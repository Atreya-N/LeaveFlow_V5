from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session, selectinload
from sqlalchemy import select

from app.database.session import get_db
from app.models.employee import Employee
from app.users.schemas import CreateUserRequest
from app.auth.dependencies import require_admin, require_manager
from app.security.password import hash_password


router = APIRouter(
    prefix="/users",
    tags=["User Management"]
)


@router.post("/")
def create_user(
    user_data: CreateUserRequest,
    current_admin: Employee = Depends(require_admin),
    db: Session = Depends(get_db)
):
    existing_user = db.scalar(
        select(Employee).where(
            Employee.employee_id == user_data.employee_id
        )
    )

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Employee ID already exists"
        )

    if user_data.role not in ["employee", "manager", "admin"]:
        raise HTTPException(
            status_code=400,
            detail="Invalid user role"
        )

    if user_data.manager_id is not None:
        manager = db.scalar(
            select(Employee).where(
                Employee.id == user_data.manager_id,
                Employee.role == "manager"
            )
        )

        if manager is None:
            raise HTTPException(
                status_code=400,
                detail="Invalid manager assignment"
            )

    hashed_password = hash_password(user_data.password)

    new_user = Employee(
        employee_id=user_data.employee_id,
        password_hash=hashed_password,
        role=user_data.role,
        manager_id=user_data.manager_id
    )

    db.add(new_user)
    db.commit()
    db.refresh(new_user)

    return {
        "message": "User created successfully",
        "employee_id": new_user.employee_id,
        "role": new_user.role,
        "manager_id": new_user.manager_id
    }


@router.get("/")
def get_users(
    current_admin: Employee = Depends(require_admin),
    db: Session = Depends(get_db)
):
    users = db.scalars(
        select(Employee).order_by(Employee.employee_id)
    ).all()

    return [
        {
            "id": user.id,
            "employee_id": user.employee_id,
            "role": user.role,
            "manager_id": user.manager_id
        }
        for user in users
    ]


@router.get("/managers/")
def get_managers(
    current_admin: Employee = Depends(require_admin),
    db: Session = Depends(get_db)
):
    managers = db.scalars(
        select(Employee)
        .where(Employee.role == "manager")
        .order_by(Employee.employee_id)
    ).all()

    return [
        {
            "id": manager.id,
            "employee_id": manager.employee_id
        }
        for manager in managers
    ]


@router.get("/assignments/")
def get_manager_assignments(
    current_admin: Employee = Depends(require_admin),
    db: Session = Depends(get_db)
):
    assigned_users = db.scalars(
        select(Employee)
        .where(
            Employee.manager_id.is_not(None),
            Employee.role.in_(["employee", "manager"])
        )
        .options(selectinload(Employee.manager))
        .order_by(Employee.employee_id)
    ).all()

    return [
        {
            "employee_id": user.id,
            "employee_number": user.employee_id,
            "role": user.role,
            "manager_id": user.manager.id,
            "manager_number": user.manager.employee_id
        }
        for user in assigned_users
        if user.manager is not None
    ]


@router.get("/team/")
def get_manager_team(
    current_manager: Employee = Depends(require_manager),
    db: Session = Depends(get_db)
):
    team_members = db.scalars(
        select(Employee)
        .where(
            Employee.manager_id == current_manager.id,
            Employee.role.in_(["employee", "manager"])
        )
        .order_by(Employee.employee_id)
    ).all()

    return [
        {
            "id": employee.id,
            "employee_id": employee.employee_id,
            "role": employee.role,
            "manager_id": employee.manager_id
        }
        for employee in team_members
    ]