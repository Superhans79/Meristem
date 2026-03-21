import os
from supabase import create_client
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Supabase credentials not set in .env")

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Test customers table
response = supabase.table("customers").select("*").execute()

print("Customers data:")
print(response.data)
