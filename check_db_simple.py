import os
import sqlite3

# Check if database exists
db_path = "scores.db"
if os.path.exists(db_path):
    conn = sqlite3.connect(db_path)
    cursor = conn.cursor()
    
    # Count total records
    cursor.execute("SELECT COUNT(*) FROM students")
    total = cursor.fetchone()[0]
    print(f"Total students: {total:,}")
    
    # Check first few records
    cursor.execute("SELECT sbd, toan, ngu_van FROM students LIMIT 5")
    records = cursor.fetchall()
    print("\nFirst 5 records:")
    for record in records:
        print(f"SBD: {record[0]}, Toán: {record[1]}, Văn: {record[2]}")
    
    conn.close()
else:
    print("Database file not found!")