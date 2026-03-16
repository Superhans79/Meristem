from fastapi import APIRouter, UploadFile, File, Form
from app.supabase_client import supabase


router = APIRouter()


# Test route to confirm router works
@router.get("/ping")
def ping():
    return {"status": "ok"}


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
    response = (
        supabase.table("jobs")
        .select("*, customers(first_name, last_name)")
        .execute()
    )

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
            "email": data.get("email"),
        }
        new_customer = supabase.table("customers").insert(customer).execute()
        customer_id = new_customer.data[0]["customer_id"]

    job = {
        "customer_id": customer_id,
        "job_name": data.get("job_name"),
        "status": data.get("status"),
    }

    response = supabase.table("jobs").insert(job).execute()
    return response.data


# =========================
# Show JOB data
# =========================
@router.get("/jobs/{job_id}")
def get_job(job_id: int):
    response = (
        supabase.table("jobs")
        .select(
            "job_id, job_name, status, description, customers(first_name,last_name,email)"
        )
        .eq("job_id", job_id)
        .single()
        .execute()
    )

    return response.data


# =========================
# Show JOB notes
# =========================
@router.get("/jobs/{job_id}/notes")
def get_notes(job_id: int):
    response = (
        supabase.table("notes")
        .select("*")
        .eq("job_id", job_id)
        .order("created_at", desc=True)
        .execute()
    )

    return response.data


# =========================
# post JOB notes
# =========================
@router.post("/jobs/{job_id}/notes")
async def add_note(
    job_id: int,
    note_text: str = Form(...),
    file: UploadFile = File(None),
):
    image_url = None

    if file:
        import time

        path = f"job_{job_id}/{int(time.time())}_{file.filename}"

        supabase.storage.from_("job-images").upload(
            path,
            await file.read(),
            {"content-type": file.content_type},
        )

        image_url = supabase.storage.from_("job-images").get_public_url(path)

    response = supabase.table("notes").insert(
        {
            "job_id": job_id,
            "note_text": note_text,
            "image_url": image_url,
        }
    ).execute()

    return response.data
