import csv
import os
from supabase import create_client
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Supabase credentials not set in .env")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

with open("customers_import.csv", newline="", encoding="utf-8") as csvfile:
    reader = csv.DictReader(csvfile)

    for row in reader:
        customer = {
            "first_name": row.get("first_name"),
            "last_name": row.get("last_name"),
            "email": row.get("email")
        }

        # skip rows without email
        if not customer["email"]:
            continue

        response = supabase.table("customers").upsert(customer, on_conflict="email").execute()

        print("Inserted/Updated:", customer["email"])
