from dataclasses import dataclass
from typing import Optional
from datetime import datetime


@dataclass
class Customer:
    customer_id: int
    email: str
    first_name: Optional[str]
    last_name: Optional[str]
    created_on: Optional[datetime]
    has_account: Optional[bool]
    accepts_marketing: Optional[bool]
    tags: Optional[str]
    mailing_lists: Optional[str]
    member_areas: Optional[str]
