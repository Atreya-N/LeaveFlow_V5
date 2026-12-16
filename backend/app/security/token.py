import jwt 
from app.database.session import settings
from datetime import timedelta, datetime, timezone

ALGORITHM = "HS256"
SECRET_KEY = settings.JWT_SECRET_KEY
ACCESS_TOKEN_EXPIRE_MINUTES = 30

def create_access_token(employee_id: str, role:str) -> str:
    to_encode = {
        "sub": employee_id,
        "role": role
    }

    expire = datetime.now(timezone.utc) + timedelta(
        minutes = ACCESS_TOKEN_EXPIRE_MINUTES
    )
    
    to_encode.update({"exp": expire})
    
    encode_jwt = jwt.encode(
        to_encode,
        SECRET_KEY,
        algorithm = ALGORITHM
    )
    
    return encode_jwt