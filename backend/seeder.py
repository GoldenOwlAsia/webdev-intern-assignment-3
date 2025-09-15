import pandas as pd
from .core.db import engine, Base
from .domain.models import Student

CSV_PATH = "backend/dataset/diem_thi_thpt_2024.csv"

def seed():
    Base.metadata.create_all(bind=engine)
    df = pd.read_csv(CSV_PATH, dtype={"sbd": str})
    df = df.where(pd.notnull(df), None)
    # clear old
    with engine.begin() as conn:
        conn.exec_driver_sql("DELETE FROM students")
    df.to_sql("students", con=engine, if_exists="append", index=False)
    print("✅ Seeded:", len(df), "rows")

if __name__ == "__main__":
    seed()
