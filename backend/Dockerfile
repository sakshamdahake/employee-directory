FROM python:3.12-slim

# System deps
RUN apt-get update && apt-get install -y \
    curl \
    && rm -rf /var/lib/apt/lists/*

# Install poetry
RUN pip install poetry

WORKDIR /app

# Copy dependency files first (for cache)
COPY pyproject.toml poetry.lock* ./

# Disable venv inside container
RUN poetry config virtualenvs.create false \
    && poetry install --no-root

# Copy application code
COPY app ./app

EXPOSE 8000

CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000"]
