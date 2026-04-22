import sqlite3
import os
from pathlib import Path

BASE_DIR = Path(__file__).parent.parent
DB_PATH = BASE_DIR / 'database' / 'artemadera.db'

def get_db_connection():
    conn = sqlite3.connect(str(DB_PATH))
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    schema_path = BASE_DIR.parent / 'database' / 'schema.sql'
    if not schema_path.exists():
        return
    
    conn = get_db_connection()
    cursor = conn.cursor()
    
    with open(schema_path, 'r') as f:
        cursor.executescript(f.read())
    
    conn.commit()
    conn.close()