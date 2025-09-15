from typing import List, Optional, Iterable, Dict
from sqlalchemy.orm import Session
from sqlalchemy import func, case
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

    # --- optimized projections for reports ---
    def subject_values(self) -> Dict[str, Iterable[Optional[float]]]:
        """Optimized: Use SQL aggregation instead of loading all records"""
        data = {}
        for subject in SUBJECTS:
            # Get all non-null values for this subject
            values = self.db.query(getattr(Student, subject))\
                          .filter(getattr(Student, subject).isnot(None))\
                          .all()
            data[subject] = [v[0] for v in values]
        return data

    def subject_levels_count(self) -> Dict[str, Dict[str, int]]:
        """Get count by levels using SQL aggregation - much faster"""
        result = {}
        
        for subject in SUBJECTS:
            attr = getattr(Student, subject)
            
            # Count by levels using SQL CASE
            levels = self.db.query(
                func.sum(case((attr >= 8, 1), else_=0)).label('excellent'),
                func.sum(case(((attr >= 6) & (attr < 8), 1), else_=0)).label('good'),
                func.sum(case(((attr >= 4) & (attr < 6), 1), else_=0)).label('average'),
                func.sum(case((attr < 4, 1), else_=0)).label('poor')
            ).filter(attr.isnot(None)).first()
            
            result[subject] = {
                '>=8': levels.excellent or 0,
                '6-8': levels.good or 0,
                '4-6': levels.average or 0,
                '<4': levels.poor or 0
            }
            
        return result

    def top10_A(self) -> List[Student]:
        # Optimized: Use SQL to calculate and sort
        return self.db.query(Student)\
                     .filter(Student.toan.isnot(None),
                            Student.vat_li.isnot(None), 
                            Student.hoa_hoc.isnot(None))\
                     .order_by((Student.toan + Student.vat_li + Student.hoa_hoc).desc())\
                     .limit(10)\
                     .all()
