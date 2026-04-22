FROM python:3.10-slim
ENV DEBIAN_FRONTEND=noninteractive
ENV MODEL_NAME=en_US-amy-medium.onnx
WORKDIR /app
RUN apt-get update && apt-get install -y curl && rm -rf /var/lib/apt/lists/*
COPY . /app
RUN pip install --no-cache-dir -r requirements.txt && pip install --no-cache-dir -r requirements_http.txt
EXPOSE 5050
CMD python -m piper.http_server --model /data/$MODEL_NAME --port 5050