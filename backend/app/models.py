def serialize_employee(emp: dict) -> dict:
    return {
        "id": str(emp["_id"]),
        "name": emp["name"],
        "email": emp["email"],
        "department": emp["department"],
        "role": emp["role"],
        "salary": emp["salary"],
        "created_at": emp["created_at"],
        "updated_at": emp["updated_at"],
    }
