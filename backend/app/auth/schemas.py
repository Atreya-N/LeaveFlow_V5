from pydantic import BaseModel, Field

class LoginRequest(BaseModel):
    employee_id: str = Field(min_length = 1)
    password: str = Field(min_length = 1)
    
class LoginResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    employee_id: str
    role: str