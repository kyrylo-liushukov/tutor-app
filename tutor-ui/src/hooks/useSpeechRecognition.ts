import { useCallback, useEffect, useRef, useState } from "react";

type UseSpeechRecognitionResult = {
  isSupported: boolean;
  transcript: string;
  startRecognition: () => void;
  stopRecognition: () => void;
  resetTranscript: () => void;
};

export function useSpeechRecognition(lang = "en-US"): UseSpeechRecognitionResult {
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const isListeningRef = useRef(false);
  const [transcript, setTranscript] = useState("");
  const [isSupported, setIsSupported] = useState(false);

  useEffect(() => {
    const SpeechRecognitionCtor =
      window.SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognitionCtor) {
      setIsSupported(false);
      return;
    }

    setIsSupported(true);
    const recognition = new SpeechRecognitionCtor();
    recognition.continuous = true;
    recognition.interimResults = false;
    recognition.lang = lang;

    recognition.onstart = () => {
      console.log("Recognition status: ACTIVE");
    };

    recognition.onspeechend = () => {
      console.log("System detected silence: Speech ended");
    };

    recognition.onaudioend = () => {
      console.log("Audio capture ended");
    };

    recognition.onresult = (event: any) => {
      let transcriptAccumulator = "";
      for (let i = event.resultIndex; i < event.results.length; i += 1) {
        if (event.results[i].isFinal) {
          transcriptAccumulator += `${event.results[i][0].transcript} `;
        }
      }
      if (transcriptAccumulator) {
        setTranscript((prev) => prev + transcriptAccumulator);
      }
    };

    recognition.onerror = (event: any) => {
      console.warn("Speech recognition error:", event.error);
      if (event.error === "not-allowed" || event.error === "audio-capture") {
        isListeningRef.current = false;
      }
    };

    const handleEnd = () => {
      if (isListeningRef.current) {
        console.log("Recognition ended (pause detected), restarting in 300ms...");
        setTimeout(() => {
          if (isListeningRef.current) {
            try {
              recognition.start();
            } catch (err) {
              console.error("Failed to restart recognition:", err);
            }
          }
        }, 300);
      }
    };

    recognition.addEventListener("end", handleEnd);
    recognitionRef.current = recognition;

    return () => {
      isListeningRef.current = false;
      recognition.removeEventListener("end", handleEnd);
      try {
        recognition.stop();
      } catch (e) {
        console.log("Unexpected error occured: ", e);
      }
    };
  }, [lang]);

  const startRecognition = useCallback(() => {
    isListeningRef.current = true;
    try {
      recognitionRef.current?.start();
    } catch (e) {
      console.warn("Recognition already started");
    }
  }, []);

  const stopRecognition = useCallback(() => {
    isListeningRef.current = false;
    recognitionRef.current?.stop();
  }, []);

  const resetTranscript = useCallback(() => {
    setTranscript("");
  }, []);

  return {
    isSupported,
    transcript,
    startRecognition,
    stopRecognition,
    resetTranscript,
  };
}
