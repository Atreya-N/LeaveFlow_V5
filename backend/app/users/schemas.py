from pydantic import BaseModel

class CreateUserRequest(BaseModel):
    employee_id: str
    password: str
    role: str
    manager_id: int | None = None