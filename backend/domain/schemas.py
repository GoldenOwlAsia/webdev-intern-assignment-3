from typing import Optional, Dict, List
from pydantic import BaseModel, RootModel

class StudentBase(BaseModel):
    sbd: str
    toan: Optional[float] = None
    ngu_van: Optional[float] = None
    ngoai_ngu: Optional[float] = None
    vat_li: Optional[float] = None
    hoa_hoc: Optional[float] = None
    sinh_hoc: Optional[float] = None
    lich_su: Optional[float] = None
    dia_li: Optional[float] = None
    gdcd: Optional[float] = None
    ma_ngoai_ngu: Optional[str] = None

class StudentRead(StudentBase):
    id: int

class ReportLevels(RootModel[Dict[str, Dict[str, int]]]):
    pass

class TopAItem(BaseModel):
    sbd: str
    total: float

class DistributionResponse(BaseModel):
    subject: str
    bin: float
    bins: List[float]
    counts: List[int]
