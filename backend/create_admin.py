
from getpass import getpass
from sqlalchemy import select

from app.database.session import SessionLocal
from app.models.employee import Employee
from app.security.password import hash_password

db = SessionLocal()

try:
    existing_admin = db.execute(
        select(Employee).where(Employee.employee_id == "0001")
    ).scalar_one_or_none()

    if existing_admin:
        print("Admin account with ID 0001 already exists.")
    else:
        admin_password = getpass("Enter admin password: ")
        if not admin_password:
            raise ValueError("Password cannot be empty")
        hashed_password = hash_password(admin_password)

        admin = Employee(
            employee_id="0001",
            password_hash=hashed_password,
            role="admin",
            manager_id=None
        )

        db.add(admin)
        db.commit()

        print("Admin account created successfully!")

except Exception:
    db.rollback()
    raise

finally:
    db.close()
