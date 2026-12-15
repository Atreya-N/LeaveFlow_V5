from fastapi import APIRouter
from app.auth.schemas import LoginRequest, LoginResponse

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)


@router.post("/login", response_model = LoginResponse)
def login(credentials: LoginRequest):
    return {
        "access_token": "test-token",
        "token_type": "bearer",
        "employee_id": credentials.employee_id,
        "role": "employee"
    }