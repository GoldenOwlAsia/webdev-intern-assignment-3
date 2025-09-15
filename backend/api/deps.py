from typing import Generator
from fastapi import Depends
from sqlalchemy.orm import Session
from ..core.db import SessionLocal
from ..services.student_service import StudentService

def get_db() -> Generator[Session, None, None]:
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

def get_service(db: Session = Depends(get_db)) -> StudentService:
    return StudentService(db)
