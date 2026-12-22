from fastapi import FastAPI, Depends
from sqlalchemy import text
from sqlalchemy.orm import Session
from fastapi.middleware.cors import CORSMiddleware

from app.database.session import get_db
from app.auth.router import router as auth_router
from app.dashboards.router import router as dashboard_router
from app.users.router import router as users_router
from app.leave.router import router as leave_router


app = FastAPI(
    title="LeaveFlow API",
    description="Backend API for the LeaveFlow leave management system",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router)
app.include_router(dashboard_router)
app.include_router(users_router)
app.include_router(leave_router)


@app.get("/")
def home():
    return {
        "message": "Welcome to LeaveFlow API",
        "status": "running"
    }


@app.get("/health/database")
def database_health(db: Session = Depends(get_db)):
    db.execute(text("SELECT 1"))
    return {
        "database": "connected",
        "status": "healthy"
    }
