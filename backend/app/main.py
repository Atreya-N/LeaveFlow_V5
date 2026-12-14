from fastapi import FastAPI

app = FastAPI(
    title = "LeaveFlow API",
    description = "Backend API for the LeaveFlow leave management system",
    version = "1.0.0"
)

@app.get("/")
def home():
    return {
        "message": "Welcome to LeaveFlow API",
        "status": "running"
    }