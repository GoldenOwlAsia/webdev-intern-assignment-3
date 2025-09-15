from .database import SessionLocal
from .models import Student

def check_first_records(n=5):
    db = SessionLocal()
    students = db.query(Student).limit(n).all()
    for s in students:
        print(f"SBD: {s.sbd}, Toán: {s.toan}, Văn: {s.ngu_van}, Anh: {s.ngoai_ngu}")
    db.close()

if __name__ == "__main__":
    print("🔍 Checking first records in students table...")
    check_first_records()
