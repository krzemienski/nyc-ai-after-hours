FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 HOME=/home/research
COPY requirements.txt /tmp/research-requirements.txt
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates tzdata \
    && rm -rf /var/lib/apt/lists/* \
    && pip install --no-cache-dir -r /tmp/research-requirements.txt \
    && useradd --create-home --uid 10001 research
WORKDIR /app
COPY research.py .
USER research
ENTRYPOINT ["python", "/app/research.py", "--catalog", "/data/events.json", "--output", "/out"]
