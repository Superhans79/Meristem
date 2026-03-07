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
def get_jobs():
    response = supabase.table("jobs").select(
    "*, customers(first_name, last_name)"
).execute()
    return response.data

@router.post("/jobs")
def create_job(job: dict):
    response = supabase.table("jobs").insert(job).execute()
    return response.data

# =========================
# CUSTOMER ADD FORM
# =========================

@router.post("/customers")
def create_customer(customer: dict):

    response = supabase.table("customers").insert(customer).execute()

    return response.data

# =========================
# ENQUIRY FORM
# =========================

@router.post("/enquiry")
def create_enquiry(data: dict):

    customer_id = data.get("customer_id")

    if not customer_id:

        customer = {
            "first_name": data.get("first_name"),
            "last_name": data.get("last_name"),
            "email": data.get("email")
        }

        new_customer = supabase.table("customers").insert(customer).execute()
        customer_id = new_customer.data[0]["customer_id"]

    job = {
        "customer_id": customer_id,
        "job_name": data.get("job_name"),
        "status": data.get("status")
    }

    response = supabase.table("jobs").insert(job).execute()

    return response.data