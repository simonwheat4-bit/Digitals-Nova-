FROM mcr.microsoft.com/playwright/python:v1.50.0-noble

WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt dnspython

COPY . .

ENV RANKPULSE_MAX_CONCURRENT=4 \
    RANKPULSE_RATE_LIMIT_PER_MIN=30 \
    RANKPULSE_DB_PATH=/app/data/rankpulse_audits.sqlite

EXPOSE 8000
CMD ["uvicorn", "backend.main:app", "--host", "0.0.0.0", "--port", "8000"]
