from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.routes.employee import router as employee_router

app = FastAPI(
    title="Employee Directory API",
    version="1.0.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",  # Vite dev server
        "http://localhost:3000",  # if you later switch
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(employee_router)


@app.get("/health")
def health_check():
    return {"status": "ok"}
