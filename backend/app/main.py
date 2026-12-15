from fastapi import FastAPI
from app.auth.routes import router as auth_router

app = FastAPI(
    title = "LeaveFlow API",
    description = "Backend API for the LeaveFlow leave management system",
    version = "1.0.0"
)

app.include_router(auth_router)

@app.get("/")
def home():
    return {
        "message": "Welcome to LeaveFlow API",
        "status": "running"
    }
    
    