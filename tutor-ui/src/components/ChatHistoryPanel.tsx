import React, { useEffect, useState, useRef, useCallback } from "react";
import { Box, Typography, Paper, CircularProgress, TextField, IconButton, InputAdornment } from "@mui/material";
import SendIcon from "@mui/icons-material/Send";
import { chatApi, HistoryEntry } from "../api/chat";
import { useToast } from "../hooks/useToast";
import { ApiError } from "../api/base";

interface ChatHistoryProps {
  chatId: string | null;
}

export const ChatHistoryPanel: React.FC<ChatHistoryProps> = ({ chatId }) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [isSending, setIsSending] = useState(false);
  const { showToast } = useToast();

  const fetchHistory = useCallback(() => {
    if (!chatId) return;
    setIsLoading(true);
    chatApi.getHistory(chatId)
      .then(setHistory)
      .catch(err => showToast(err?.message || "Unknown error occured during retrieving chat history", "error", 5000))
      .finally(() => setIsLoading(false));
  }, [chatId, showToast]);

  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  useEffect(() => {
    const handleUpdate = (e: Event) => {
      const customEvent = e as CustomEvent;
      if (customEvent.detail === chatId) {
        fetchHistory();
      }
    };
    window.addEventListener("chatUpdated", handleUpdate);
    return () => window.removeEventListener("chatUpdated", handleUpdate);
  }, [chatId, fetchHistory]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [history]);

  const handleSend = async () => {
    if (!chatId || isSending) return;
    try {
      setIsSending(true);
      const updatedHistory = await chatApi.addHistory(chatId, { message: message.trim() });
      setHistory(updatedHistory);
      setMessage("");
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || "Unknwon error occured during sending the message :(", "error", 3000);
    } finally {
      setIsSending(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!chatId) {
    return (
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', bgcolor: 'background.default' }}>
        <Typography variant="h6" color="text.secondary">
          Choose a chat or create a new one ✨
        </Typography>
      </Box>
    );
  }

  if (isLoading) {
    return (
      <Box sx={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', height: '100%', bgcolor: 'background.default' }}>
      <Box sx={{ 
        flex: 1, 
        overflowY: 'auto', 
        p: 3, 
        display: 'flex', 
        flexDirection: 'column', 
        gap: 2 
      }}>
        {isLoading && history.length === 0 ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', mt: 5 }}><CircularProgress /></Box>
        ) : history.length === 0 ? (
          <Typography align="center" color="text.secondary" sx={{ mt: 5 }}>Chat history is empty 🙃</Typography>
        ) : (
          history.map((msg, index) => {
            const isUser = msg.role === "USER";
            return (
              <Box key={index} sx={{ display: 'flex', justifyContent: isUser ? 'flex-end' : 'flex-start' }}>
                <Paper 
                  elevation={1} 
                  sx={{
                    p: 2, 
                    maxWidth: '75%',
                    borderRadius: 3,
                    bgcolor: isUser ? 'primary.main' : 'background.paper',
                    color: isUser ? 'primary.contrastText' : 'text.primary',
                    borderTopRightRadius: isUser ? 4 : 24,
                    borderTopLeftRadius: !isUser ? 4 : 24,
                  }}
                >
                  <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap' }}>
                    {msg.prompt}
                  </Typography>
                </Paper>
              </Box>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </Box>
      <Box sx={{ p: 2, bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider' }}>
        <TextField
          fullWidth
          multiline
          maxRows={4}
          placeholder="Type your message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
          disabled={isSending}
          InputProps={{
            endAdornment: (
              <InputAdornment position="end">
                <IconButton 
                  color="primary" 
                  onClick={handleSend} 
                  disabled={isSending}
                >
                  {isSending ? <CircularProgress size={24} /> : <SendIcon />}
                </IconButton>
              </InputAdornment>
            ),
          }}
          sx={{
            '& .MuiOutlinedInput-root': {
              borderRadius: 4,
            }
          }}
        />
        {message.length > 0 && (
          <Typography variant="caption" color="error" sx={{ ml: 2, mt: 0.5 }}>
            Minimum 1 character required ({message.length}/20)
          </Typography>
        )}
      </Box>
    </Box>
  );
};
