from typing import List, Optional, Iterable, Dict
from sqlalchemy.orm import Session
from ..domain.models import Student
from ..domain.subjects import SUBJECTS

class StudentRepository:
    """Làm việc với DB (ORM)."""

    def __init__(self, db: Session):
        self.db = db

    # --- basic ---
    def get_by_sbd(self, sbd: str) -> Optional[Student]:
        return self.db.query(Student).filter(Student.sbd == sbd).first()

    def all(self) -> List[Student]:
        return self.db.query(Student).all()

    # --- projections for reports ---
    def subject_values(self) -> Dict[str, Iterable[Optional[float]]]:
        data = {s: [] for s in SUBJECTS}
        for st in self.all():
            for s in SUBJECTS:
                data[s].append(getattr(st, s))
        return data

    def top10_A(self) -> List[Student]:
        # Sắp xếp theo tổng điểm khối A
        students = self.all()
        return sorted(
            students,
            key=lambda s: (s.toan or 0) + (s.vat_li or 0) + (s.hoa_hoc or 0),
            reverse=True
        )[:10]
