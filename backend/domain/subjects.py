from typing import Dict, Iterable, List, Optional

SUBJECTS = ["toan","ngu_van","ngoai_ngu","vat_li","hoa_hoc","sinh_hoc","lich_su","dia_li","gdcd"]

class SubjectManager:
    """Quản lý nghiệp vụ các môn: nhóm mức điểm, histogram, v.v."""
    LEVEL_KEYS = (">=8","6-8","4-6","<4")

    @staticmethod
    def subjects() -> List[str]:
        return SUBJECTS

    @staticmethod
    def bucket_level(score: float) -> str:
        if score >= 8: return ">=8"
        if score >= 6: return "6-8"
        if score >= 4: return "4-6"
        return "<4"

    @classmethod
    def levels_report(cls, values_by_subject: Dict[str, Iterable[Optional[float]]]) -> Dict[str, Dict[str, int]]:
        """Nhận {subject: [scores]} → trả {subject: {level: count}}"""
        result: Dict[str, Dict[str, int]] = {}
        for subj, arr in values_by_subject.items():
            lvl = {k:0 for k in cls.LEVEL_KEYS}
            for v in arr:
                if v is None:  # skip NA
                    continue
                lvl[cls.bucket_level(float(v))] += 1
            result[subj] = lvl
        return result

    @staticmethod
    def histogram(values: Iterable[Optional[float]], step: float = 0.5) -> Dict[str, List[float]]:
        """Bins 0..10 theo step; trả {bins, counts}"""
        vals = [float(v) for v in values if v is not None]
        if not vals:
            return {"bins":[0.0], "counts":[0]}
        import math
        steps = int(math.ceil(10/step)) + 1
        bins = [round(i*step, 2) for i in range(steps)]
        counts = [0]*len(bins)
        for v in vals:
            idx = min(int(v//step), len(bins)-1)
            counts[idx] += 1
        return {"bins": bins, "counts": counts}
