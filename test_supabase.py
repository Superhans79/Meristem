from supabase import create_client

SUPABASE_URL = "https://rqodpuizvreiwmtqvphe.supabase.co"
SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJxb2RwdWl6dnJlaXdtdHF2cGhlIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzIxMzYyMDksImV4cCI6MjA4NzcxMjIwOX0.LJuO1t9td8rjrPNgzzZajT-AWXLHfOtN0qcd3pkHeeI"  # noqa: E501

supabase = create_client(SUPABASE_URL, SUPABASE_KEY)

# Test customers table
response = supabase.table("customers").select("*").execute()

print("Customers data:")
print(response.data)
