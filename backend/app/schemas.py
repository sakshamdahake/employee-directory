from pydantic import BaseModel, EmailStr
from datetime import datetime


class EmployeeBase(BaseModel):
    name: str
    email: EmailStr
    department: str
    role: str
    salary: int


class EmployeeCreate(EmployeeBase):
    pass


class EmployeeResponse(EmployeeBase):
    id: str
    created_at: datetime
    updated_at: datetime
