import React from "react";
import { Box, Typography, Paper, CircularProgress } from "@mui/material";
import { Mic, StopCircle } from "@mui/icons-material";

type VoiceRecorderProps = {
  isRecording: boolean;
  isSupported: boolean;
  isLoading: boolean;
  onToggle: () => void;
};

export const VoiceRecorder: React.FC<VoiceRecorderProps> = ({ isRecording, isSupported, isLoading, onToggle, }) => {
  return (
    <Box
      sx={{
        maxWidth: 800,
        mx: "auto",
        mt: 6,
        p: 3,
        textAlign: "center",
      }}
    >
      <Box>
        <Typography color="text.secondary">
          Use <b>Spacebar</b> or <b>Click the area</b> below to record your message.
        </Typography>
      </Box>
      {!isSupported && (
        <Paper
          sx={{
            mt: 3,
            p: 2,
            backgroundColor: "#fff3cd",
          }}
        >
          <Typography color="warning.main">
            Speech Recognition is not supported in this browser.
          </Typography>
        </Paper>
      )}
      <Paper
        onClick={!isLoading ? onToggle : undefined}
        elevation={isRecording ? 6 : 1}
        sx={{
          mt: 4,
          height: 300,
          borderRadius: 4,
          border: "3px dashed",
          borderColor: isRecording ? "error.main" : "grey.300",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          cursor: isLoading ? "not-allowed" : "pointer",
          transition: "all 0.3s ease",
          backgroundColor: isRecording ? "#fff5f5" : "#fff",
          "&:hover": {
            boxShadow: isLoading ? 1 : 6,
          },
        }}
      >
        <Box sx={{ mb: 2, position: "relative", display: "flex", alignItems: "center", justifyContent: "center" }}>
          {isLoading ? (
            <CircularProgress size={64} thickness={4} />
          ) : isRecording ? (
            <StopCircle color="error" sx={{ fontSize: 64 }} />
          ) : (
            <Mic color="primary" sx={{ fontSize: 64 }} />
          )}
        </Box>
        <Typography
          variant="h6"
          sx={{
            mt: 2,
            color: isLoading ? "text.secondary" : isRecording ? "error.main" : "text.primary",
          }}
        >
          {isLoading ? "Processing audio..." : isRecording ? "Recording in progress..." : "Start Recording"}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {isLoading ? "Please wait" : isRecording ? "Click or press Space to Stop" : "Click or press Space to Start"}
        </Typography>
      </Paper>
    </Box>
  );
};
