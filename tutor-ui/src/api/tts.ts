// const TTS_URL = "http://localhost:5050";
const TTS_URL = "/tts";

export async function fetchTtsAudio(text: string): Promise<Blob> {
  const response = await fetch(`${TTS_URL}/process`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ text }),
  });

  if (!response.ok) {
    throw new Error(`TTS request failed: ${response.status}`);
  }

  return response.blob();
}
