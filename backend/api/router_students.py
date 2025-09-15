from fastapi import APIRouter, Depends, HTTPException
from ..api.deps import get_service
from ..services.student_service import StudentService
from ..domain.schemas import StudentRead, TopAItem


router = APIRouter(tags=["students"])

@router.get("/student/{sbd}", response_model=StudentRead)
def get_student(sbd: str, service: StudentService = Depends(get_service)):
    st = service.get_student(sbd)
    if not st:
        raise HTTPException(404, "Student not found")
    return st

@router.get("/top10A", response_model=list[TopAItem])
def top10A(service: StudentService = Depends(get_service)):
    return service.top10_A()
