import React, { useCallback, useEffect, useRef, useState } from "react";
import { useReactMediaRecorder } from "react-media-recorder";
import { VoiceRecorder } from "./VoiceRecorder";
import { fetchTtsAudio } from "../api/tts";
import { modelApi } from "../api/model";
import { useSpeechRecognition } from "../hooks/useSpeechRecognition";
import { Box, Typography } from "@mui/material";
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import { useToast } from "../hooks/useToast";
import { ApiError } from "../api/base";

interface Props {
  chatId: string | null;
}

export const VoiceChatPanel: React.FC<Props> = ({ chatId }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const hasPlayedTtsRef = useRef(false);
  const { transcript, isSupported, startRecognition, stopRecognition, resetTranscript } = useSpeechRecognition("en-US");
  const { status, startRecording, stopRecording } = useReactMediaRecorder({ audio: true });
  const isRecording = status === "recording";
  const { showToast } = useToast();

  const playAudio = useCallback(async (audioBlob: Blob) => {
    const audioUrl = URL.createObjectURL(audioBlob);
    const audio = new Audio(audioUrl);
    audio.onended = () => URL.revokeObjectURL(audioUrl);
    await audio.play();
  }, []);

  const handleToggleAction = useCallback(() => {
    if (isProcessing || !chatId) return;
    if (isRecording) {
      stopRecording();
      stopRecognition();
      return;
    }
    resetTranscript();
    hasPlayedTtsRef.current = false;
    startRecording();
    startRecognition();
  }, [isRecording, isProcessing, resetTranscript, startRecognition, startRecording, stopRecognition, stopRecording, chatId]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const isTyping = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable;
      if (event.code === "Space" && !isTyping) {
        event.preventDefault();
        handleToggleAction();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleToggleAction]);

  useEffect(() => {
    if (isRecording || !transcript.trim() || hasPlayedTtsRef.current || !chatId) return;

    hasPlayedTtsRef.current = true;

    const process = async () => {
      try {
        setIsProcessing(true);
        const response = await modelApi.call(transcript, chatId);
        window.dispatchEvent(new CustomEvent("chatUpdated", { detail: chatId }));
        const audioBlob = await fetchTtsAudio(response.response);
        await playAudio(audioBlob);
      } catch (error) {
        const apiError = error as ApiError;
        showToast(apiError.message || "Something went wrong during processing the request :(", "error", 5000);
      } finally {
        setIsProcessing(false);
      }
    };
    void process();
  }, [isRecording, transcript, playAudio, chatId, showToast]);

  if (!chatId) {
    return (
      <Box 
        sx={{ 
          flex: 1, 
          display: 'flex', 
          flexDirection: 'column',
          height: '100%', 
          alignItems: 'center', 
          justifyContent: 'center',
          p: 3,
          textAlign: 'center'
        }}
      >
        <ChatBubbleOutlineIcon sx={{ fontSize: 60, color: 'action.disabled', mb: 2 }} />
        <Typography 
          variant="h4"
          component="h2"
          gutterBottom
          sx={{ 
            fontWeight: 700, 
            color: 'text.primary',
            maxWidth: '500px' 
          }}
        >
          Ready to practice?
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ maxWidth: '400px' }} >
          Select an existing conversation from the sidebar or create a new one to start your voice session.
        </Typography>
      </Box>
    );
  }

  return (
    <VoiceRecorder
      isRecording={isRecording}
      isSupported={isSupported}
      isLoading={isProcessing}
      onToggle={handleToggleAction}
    />
  );
};

export default VoiceChatPanel;
