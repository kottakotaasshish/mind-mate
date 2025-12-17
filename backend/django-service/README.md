# Django Service

Minimal Django backend for **mental-health-chatbot**.

## Tech

- Python 3.12 (venv: `proj_env1`)
- Django 4.2 LTS
- Docker (python:3.12-slim)

## Quickstart (local)

````bash
cd backend/django-service
source proj_env1/bin/activate
python manage.py runserver  # http://127.0.0.1:8000

## First endpoint
- `GET /health` → `{"status":"ok"}`

## Database & Admin
```bash
python manage.py migrate
python manage.py createsuperuser
# Admin UI: http://127.0.0.1:8000/admin/

docker build -t django-service:latest .
docker run --rm -p 8000:8000 django-service:latest
# Test: http://127.0.0.1:8000/health


---

````
