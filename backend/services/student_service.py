from typing import Dict, List
from sqlalchemy.orm import Session
from ..infra.repository import StudentRepository
from ..domain.schemas import TopAItem
from ..domain.subjects import SubjectManager, SUBJECTS

class StudentService:
    """Chứa business logic, tách khỏi tầng Repository/ORM."""

    def __init__(self, db: Session):
        self.repo = StudentRepository(db)

    # Query theo SBD
    def get_student(self, sbd: str):
        return self.repo.get_by_sbd(sbd)

    # Báo cáo 4 mức điểm
    def report_levels(self) -> Dict[str, Dict[str, int]]:
        # Use optimized SQL aggregation method
        return self.repo.subject_levels_count()

    # Top 10 khối A
    def top10_A(self) -> List[TopAItem]:
        rows = self.repo.top10_A()
        return [TopAItem(sbd=st.sbd, total=(st.toan or 0)+(st.vat_li or 0)+(st.hoa_hoc or 0)) for st in rows]

    # Phổ điểm theo môn
    def subject_distribution(self, subject: str, step: float):
        # Map common aliases to correct subject keys
        subject_aliases = {
            'van': 'ngu_van',
            'văn': 'ngu_van', 
            'anh': 'ngoai_ngu',
            'ly': 'vat_li',
            'lý': 'vat_li',
            'hoa': 'hoa_hoc',
            'sinh': 'sinh_hoc', 
            'su': 'lich_su',
            'sử': 'lich_su',
            'dia': 'dia_li',
            'địa': 'dia_li'
        }
        
        # Use alias if provided, otherwise use original subject
        actual_subject = subject_aliases.get(subject, subject)
        
        if actual_subject not in SUBJECTS:
            raise ValueError(f"Invalid subject: {subject}. Valid subjects: {', '.join(SUBJECTS)}")
        
        values = self.repo.subject_values()[actual_subject]
        return SubjectManager.histogram(values, step)
