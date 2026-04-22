#!/bin/sh
echo "Waiting for Ollama server to start..."
while ! ollama list >/dev/null 2>&1; do
    sleep 2
done
echo "Ollama server is up and running!"

if [ -z "$OLLAMA_MODELS" ]; then
    echo "No models specified in OLLAMA_MODELS env variable. Exiting."
    exit 0
fi

MODELS=$(echo "$OLLAMA_MODELS" | tr ',' ' ')

for MODEL in $MODELS; do
    echo "----------------------------------------"
    echo "Checking model: $MODEL"
    
    if ollama list | grep -q "$MODEL"; then
        echo "[SKIP] Model $MODEL is already installed."
    else
        echo "[PULL] Model $MODEL is missing. Pulling now..."
        ollama pull "$MODEL"
        echo "[DONE] Model $MODEL successfully pulled."
    fi
done

echo "----------------------------------------"
echo "All requested models are ready!"