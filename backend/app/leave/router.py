from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from sqlalchemy import select, func
from sqlalchemy.orm import Session, selectinload
from datetime import date

from app.database.session import get_db
from app.models.employee import Employee
from app.models.leave_application import LeaveApplication
from app.auth.dependencies import (
    require_admin,
    require_manager,
    get_current_employee
)


router = APIRouter(
    prefix="/leave",
    tags=["Leave Management"]
)


class LeaveDecisionRequest(BaseModel):
    status: str


class LeaveApplicationRequest(BaseModel):
    leave_type: str
    start_date: date
    end_date: date
    reason: str


@router.get("/admin/requests/")
def get_all_leave_requests(
    current_admin: Employee = Depends(require_admin),
    db: Session = Depends(get_db)
):
    leave_requests = db.scalars(
        select(LeaveApplication)
        .options(
            selectinload(LeaveApplication.employee)
            .selectinload(Employee.manager)
        )
        .order_by(LeaveApplication.submitted_at.desc())
    ).all()

    return [
        {
            "id": leave.id,
            "employee_id": leave.employee.employee_id,
            "manager_employee_id": (
                leave.employee.manager.employee_id
                if leave.employee.manager else None
            ),
            "manager_id": leave.employee.manager_id,
            "leave_type": leave.leave_type,
            "start_date": leave.start_date,
            "end_date": leave.end_date,
            "status": leave.status,
            "reason": leave.reason
        }
        for leave in leave_requests
    ]


@router.get("/manager/requests/")
def get_team_leave_requests(
    current_manager: Employee = Depends(require_manager),
    db: Session = Depends(get_db)
):
    leave_requests = db.scalars(
        select(LeaveApplication)
        .join(LeaveApplication.employee)
        .where(
            Employee.manager_id == current_manager.id,
            Employee.role.in_(["employee", "manager"])
        )
        .options(selectinload(LeaveApplication.employee))
        .order_by(LeaveApplication.submitted_at.desc())
    ).all()

    return [
        {
            "id": leave.id,
            "employee_id": leave.employee.employee_id,
            "leave_type": leave.leave_type,
            "start_date": leave.start_date,
            "end_date": leave.end_date,
            "status": leave.status,
            "reason": leave.reason
        }
        for leave in leave_requests
    ]


@router.get("/my-requests/")
def get_my_leave_requests(
    current_employee: Employee = Depends(get_current_employee),
    db: Session = Depends(get_db)
):
    leave_requests = db.scalars(
        select(LeaveApplication)
        .where(
            LeaveApplication.employee_id == current_employee.id
        )
        .order_by(LeaveApplication.submitted_at.desc())
    ).all()

    return [
        {
            "id": request.id,
            "employee_id": current_employee.employee_id,
            "leave_type": request.leave_type,
            "start_date": request.start_date,
            "end_date": request.end_date,
            "status": request.status,
            "reason": request.reason,
            "submitted_at": request.submitted_at
        }
        for request in leave_requests
    ]


@router.get("/manager/stats/")
def get_manager_stats(
    current_manager: Employee = Depends(require_manager),
    db: Session = Depends(get_db)
):
    team_members = db.scalar(
        select(func.count(Employee.id)).where(
            Employee.manager_id == current_manager.id,
            Employee.role.in_(["employee", "manager"])
        )
    ) or 0

    leave_counts = db.execute(
        select(
            LeaveApplication.status,
            func.count(LeaveApplication.id)
        )
        .join(LeaveApplication.employee)
        .where(
            Employee.manager_id == current_manager.id,
            Employee.role.in_(["employee", "manager"])
        )
        .group_by(LeaveApplication.status)
    ).all()

    counts = {
        "pending": 0,
        "approved": 0,
        "rejected": 0
    }

    for status, count in leave_counts:
        if status in counts:
            counts[status] = count

    return {
        "teamMembers": team_members,
        "pendingRequests": counts["pending"],
        "approvedRequests": counts["approved"],
        "rejectedRequests": counts["rejected"]
    }


@router.patch("/manager/requests/{leave_id}/decision/")
def decide_leave_request(
    leave_id: int,
    decision: LeaveDecisionRequest,
    current_manager: Employee = Depends(require_manager),
    db: Session = Depends(get_db)
):
    if decision.status not in ["approved", "rejected"]:
        raise HTTPException(
            status_code=400,
            detail="Status must be approved or rejected"
        )

    leave_request = db.scalar(
        select(LeaveApplication)
        .join(LeaveApplication.employee)
        .where(
            LeaveApplication.id == leave_id,
            Employee.manager_id == current_manager.id,
            Employee.role.in_(["employee", "manager"])
        )
    )

    if leave_request is None:
        raise HTTPException(
            status_code=404,
            detail="Leave request not found in your team"
        )

    if leave_request.status != "pending":
        raise HTTPException(
            status_code=400,
            detail="This leave request has already been processed"
        )

    employee = db.get(Employee, leave_request.employee_id)

    if employee is None:
        raise HTTPException(
            status_code=404,
            detail="Employee not found"
        )

    leave_days = (
        leave_request.end_date - leave_request.start_date
    ).days + 1

    # Normalize leave type to support both Paid_leave and Paid Leave.
    normalized_leave_type = (
        leave_request.leave_type
        .strip()
        .lower()
        .replace("_", " ")
    )

    is_paid_leave = normalized_leave_type == "paid leave"

    if decision.status == "approved" and is_paid_leave:

        if employee.paid_leave_balance < leave_days:
            raise HTTPException(
                status_code=400,
                detail=(
                    f"Insufficient paid leave balance. "
                    f"Required: {leave_days} days, "
                    f"Available: {employee.paid_leave_balance} days."
                )
            )

        employee.paid_leave_balance -= leave_days

    leave_request.status = decision.status

    db.commit()
    db.refresh(leave_request)
    db.refresh(employee)

    return {
        "message": f"Leave request {decision.status} successfully",
        "request_id": leave_request.id,
        "status": leave_request.status,
        "paid_leave_balance": employee.paid_leave_balance
    }


@router.post("/apply/")
def apply_for_leave(
    application: LeaveApplicationRequest,
    current_employee: Employee = Depends(get_current_employee),
    db: Session = Depends(get_db)
):
    if application.end_date < application.start_date:
        raise HTTPException(
            status_code=400,
            detail="End date cannot be earlier than start date"
        )

    leave_application = LeaveApplication(
        employee_id=current_employee.id,
        leave_type=application.leave_type,
        start_date=application.start_date,
        end_date=application.end_date,
        reason=application.reason,
        status="pending"
    )

    db.add(leave_application)
    db.commit()
    db.refresh(leave_application)

    return {
        "message": "Leave application submitted successfully",
        "request_id": leave_application.id,
        "status": leave_application.status
    }


@router.get("/my-balance/")
def get_my_paid_leave_balance(
    current_employee: Employee = Depends(get_current_employee)
):
    return {
        "paid_leave_balance": current_employee.paid_leave_balance
    }