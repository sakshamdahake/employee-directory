from fastapi import APIRouter, Query, HTTPException
from pymongo.errors import DuplicateKeyError
from datetime import datetime

from app.database import employee_collection
from app.schemas import EmployeeCreate
from app.models import serialize_employee
from app.utils import validate_object_id

router = APIRouter(prefix="/employees", tags=["Employees"])


@router.post("/", status_code=201)
def create_employee(employee: EmployeeCreate):
    data = employee.dict()
    data["created_at"] = datetime.utcnow()
    data["updated_at"] = datetime.utcnow()

    try:
        result = employee_collection.insert_one(data)
        return {"id": str(result.inserted_id)}
    except DuplicateKeyError:
        raise HTTPException(
            status_code=409,
            detail="Employee with this email already exists",
        )


@router.get("/")
def list_employees(
    search: str | None = Query(None),
    department: str | None = Query(None),
    page: int = Query(1, ge=1),
    limit: int = Query(20, le=100),
):
    query = {}

    if search:
        query["name"] = {"$regex": search, "$options": "i"}

    if department:
        query["department"] = department

    skip = (page - 1) * limit

    employees = (
        employee_collection
        .find(query)
        .skip(skip)
        .limit(limit)
    )

    return [serialize_employee(emp) for emp in employees]


@router.get("/{employee_id}")
def get_employee(employee_id: str):
    obj_id = validate_object_id(employee_id)

    emp = employee_collection.find_one({"_id": obj_id})
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    return serialize_employee(emp)


@router.put("/{employee_id}")
def update_employee(employee_id: str, employee: EmployeeCreate):
    obj_id = validate_object_id(employee_id)

    result = employee_collection.update_one(
        {"_id": obj_id},
        {
            "$set": {
                **employee.dict(),
                "updated_at": datetime.utcnow(),
            }
        },
    )

    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Employee not found")

    return {"status": "updated"}


@router.delete("/{employee_id}")
def delete_employee(employee_id: str):
    obj_id = validate_object_id(employee_id)

    result = employee_collection.delete_one({"_id": obj_id})
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Employee not found")

    return {"status": "deleted"}
