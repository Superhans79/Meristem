from typing import List
from models.customer import Customer
from config.supabase_client import supabase
from datetime import datetime


def load_customers() -> List[Customer]:
    response = supabase.table("customers").select("*").order("customer_id").execute()

    rows = response.data or []

    customers: List[Customer] = []

    for row in rows:
        customers.append(
            Customer(
                customer_id=row.get("customer_id"),
                email=row.get("email"),
                first_name=row.get("first_name"),
                last_name=row.get("last_name"),
                created_on=_parse_datetime(row.get("created_on")),
                has_account=row.get("has_account"),
                accepts_marketing=row.get("accepts_marketing"),
                tags=row.get("tags"),
                mailing_lists=row.get("mailing_lists"),
                member_areas=row.get("member_areas"),
            )
        )

    return customers


def _parse_datetime(value):
    if value is None:
        return None
    return datetime.fromisoformat(value.replace("Z", "+00:00"))
