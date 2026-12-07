FROM python:3.12-slim
ENV PYTHONDONTWRITEBYTECODE=1 PYTHONUNBUFFERED=1 HOME=/home/research
RUN apt-get update && apt-get install -y --no-install-recommends ca-certificates tzdata \
    && rm -rf /var/lib/apt/lists/* \
    && pip install --no-cache-dir claude-agent-sdk==0.2.190 \
    && useradd --create-home --uid 10001 research
WORKDIR /app
COPY research.py .
USER research
ENTRYPOINT ["python", "/app/research.py"]
