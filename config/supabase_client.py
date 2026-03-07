from dotenv import load_dotenv
import os
from supabase import create_client, Client

load_dotenv()  # ← THIS IS REQUIRED

SUPABASE_URL = os.getenv("SUPABASE_URL")
SUPABASE_KEY = os.getenv("SUPABASE_KEY")

if not SUPABASE_URL or not SUPABASE_KEY:
    raise ValueError("Supabase URL and KEY must be set")

supabase: Client = create_client(SUPABASE_URL, SUPABASE_KEY)

