from sqlalchemy import create_engine

DATABASE_URL = "postgresql+psycopg://username:password@localhost:5432/leaveflow"

engine = create_engine(DATABASE_URL)