from fastapi import APIRouter
from app.supabase_client import supabase

router = APIRouter()

# Test route to confirm router works
@router.get("/ping")
def ping():
    return {"status": "ok"}

# Customers route
@router.get("/customers")
def get_customers():
    res = supabase.table("customers").select("*").execute()
    return res.data



# =========================
# CUSTOMERS WITH NO JOBS
# =========================
@router.get("/customers/no-jobs")
def customers_no_jobs():
    res = supabase.rpc("customers_with_no_jobs").execute()
    return res.data



# =========================
# FOLLOW-UPS WITH CUSTOMER DATA
# =========================
@router.get("/customers/follow-ups")
def customers_followups():
    res = (
        supabase.table("follow_ups")
        .select("*, customers(*)")
        .execute()
    )
    return res.data


# =========================
# JOBS WITH CUSTOMER DATA
# =========================
@router.get("/jobs")
def jobs_per_customer():
    res = (
        supabase.table("jobs")
        .select("*, customers(*)")
        .execute()
    )
    return res.data

