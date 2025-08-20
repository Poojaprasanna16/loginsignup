from sqlalchemy import create_engine

DATABASE_URL = "mysql+pymysql://root:pooja_16@localhost:3306/userdb"
engine = create_engine(DATABASE_URL)

try:
    with engine.connect() as conn:
        print("Database connection successful!")
except Exception as e:
    print("Database connection failed:", e)