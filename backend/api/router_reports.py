from typing import Dict
from fastapi import APIRouter, Depends, HTTPException, Query
from ..api.deps import get_service
from ..services.student_service import StudentService
from ..domain.schemas import DistributionResponse, ReportLevels
from ..domain.subjects import SubjectManager

router = APIRouter(tags=["reports"])  # ✅

@router.get("/subjects")
def subjects():
    return SubjectManager.subjects()

@router.get("/report", response_model=ReportLevels)
def report_levels(service: StudentService = Depends(get_service)):
    data = service.report_levels()
    return ReportLevels(data)

@router.get("/subject-distribution/{subject}", response_model=DistributionResponse)
def subject_distribution(
    subject: str,
    bin: float = Query(0.5, ge=0.1, le=2),
    service: StudentService = Depends(get_service),
):
    try:
        payload = service.subject_distribution(subject, bin)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    return {"subject": subject, "bin": bin, **payload}
