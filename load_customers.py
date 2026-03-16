import csv
from supabase import create_client

url = "https://rqodpuizvreiwmtqvphe.supabase.co"
key = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJxb2RwdWl6dnJlaXdtdHF2cGhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMzYyMDksImV4cCI6MjA4NzcxMjIwOX0.LJuO1t9td8rjrPNgzzZajT-AWXLHfOtN0qcd3pkHeeI"  # noqa: E501


supabase = create_client(url, key)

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
