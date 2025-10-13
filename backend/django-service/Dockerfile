# syntax=docker/dockerfile:1
FROM python:3.12-slim

# prevent Python from buffering stdout/stderr
ENV PYTHONUNBUFFERED=1

# set work directory inside container
WORKDIR /app

# copy dependency file and install
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# copy project code
COPY . .

# expose Django's default port
EXPOSE 8000

# default command (can be overridden by docker run)
CMD ["python", "manage.py", "runserver", "0.0.0.0:8000"]
