from pydantic import BaseModel, Field

class LoginRequest(BaseModel):
    employee_id: str = Field(min_length = 1)
    password: str = Field(min_length = 1)
    
class LoginResponse(BaseModel):
    message: str
    employee_id: str
    role: str