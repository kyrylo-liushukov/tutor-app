import React, { useEffect, useState } from "react";
import { Box, Stack, TextField, Button, Select, MenuItem, FormControl, InputLabel, List, Typography, Divider, 
  SelectChangeEvent, Dialog, DialogTitle, DialogContent, DialogActions, IconButton, Tooltip
} from "@mui/material";
import AddIcon from "@mui/icons-material/Add";
import { chatApi, Chat } from "../api/chat";
import { ChatSidebarItem } from "./ChatSidebarItem";
import { modelApi, PlatformsResponse } from "../api/model";
import { useToast } from "../hooks/useToast";
import { ApiError } from "../api/base";

interface Props {
  selectedChatId: string | null;
  onSelectChat: (id: string | null) => void;
  isHistoryOpen: boolean;
  onToggleHistory: (chatId: string) => void;
}

export const ChatSidebar: React.FC<Props> = ({ selectedChatId, onSelectChat, isHistoryOpen, onToggleHistory }) => {
  const [chats, setChats] = useState<Chat[]>([]);
  const [availablePlatforms, setAvailablePlatforms] = useState<PlatformsResponse | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [newChatTitle, setNewChatTitle] = useState("");
  const [selectedPlatform, setSelectedPlatform] = useState<string>("");
  const [selectedModel, setSelectedModel] = useState<string>("");
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);
  const { showToast } = useToast();

  useEffect(() => {
    chatApi.getAll().then(setChats).catch(err => showToast(err?.message || "Unknown error occured during getting all chats :("));
    modelApi.getPlatforms().then(setAvailablePlatforms).catch(err => showToast(err?.message || "Unknown error occured during retrieving all available platforms"));
  }, [showToast]);

  const handlePlatformChange = (e: SelectChangeEvent) => {
    setSelectedPlatform(e.target.value);
    setSelectedModel(""); 
  };

  const handleCloseDialog = () => {
    setIsDialogOpen(false);
    setNewChatTitle("");
    setSelectedPlatform("");
    setSelectedModel("");
  };

  const handleCreate = async () => {
    if (!selectedPlatform || !selectedModel) return;
    try {
      const newChat = await chatApi.create({
        title: newChatTitle,
        platform: selectedPlatform,
        model: selectedModel
      });
      setChats(prev => [...prev, newChat]);
      onSelectChat(newChat.id);
      handleCloseDialog();
      showToast("Chat has been successfully created", "success", 1500);
    } catch (error) {
      const apiError = error as ApiError;
      showToast(apiError.message || "Unknown error occured during creating a chat :(");
    }
  };

  const askDeleteConfirmation = (e: React.MouseEvent, chatId: string) => {
    e.stopPropagation();
    setDeleteConfirmId(chatId);
  };

  const handleConfirmDelete = async () => {
    if (!deleteConfirmId) return;
    try {
      await chatApi.delete(deleteConfirmId);
      setChats(prev => prev.filter(c => c.id !== deleteConfirmId));
      if (selectedChatId === deleteConfirmId) {
        onSelectChat(null);
      }
      showToast("Chat deleted", "success", 1500);
    } catch (error) {
      const apiEror = error as ApiError;
      showToast(apiEror.message || "Failed to delete chat");
    } finally {
      setDeleteConfirmId(null);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    e.stopPropagation(); 
  };

  return (
    <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
          My chats
        </Typography>
        <Tooltip title="Create new chat">
          <IconButton 
            color="primary" 
            onClick={() => setIsDialogOpen(true)}
            sx={{ bgcolor: 'action.hover' }}
          >
            <AddIcon />
          </IconButton>
        </Tooltip>
      </Box>
      <Divider />
      <List sx={{ flexGrow: 1, overflowY: 'auto', px: 1 }}>
        {chats.map(chat => (
          <ChatSidebarItem 
            key={chat.id}
            chat={chat}
            isSelected={chat.id === selectedChatId}
            isHistoryOpen={isHistoryOpen}
            onSelect={onSelectChat}
            onToggleHistory={onToggleHistory}
            onDelete={askDeleteConfirmation}
          />
        ))}
      </List>
      <Dialog 
        open={isDialogOpen} 
        onClose={handleCloseDialog}
        maxWidth="xs"
        fullWidth
      >
        <DialogTitle>Create chat</DialogTitle>
        <DialogContent dividers>
          <Stack spacing={3} sx={{ mt: 1 }}>
            <TextField 
              label="Title" 
              variant="outlined" 
              size="small"
              required
              error={newChatTitle.length > 0 && !newChatTitle.trim()}
              value={newChatTitle} 
              onChange={e => setNewChatTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              fullWidth
              autoFocus
            />
            <FormControl size="small" fullWidth>
              <InputLabel>Platform</InputLabel>
              <Select
                value={selectedPlatform}
                label="Platform"
                onChange={handlePlatformChange}
              >
                {availablePlatforms && Object.keys(availablePlatforms).map(p => (
                  <MenuItem key={p} value={p}>{p}</MenuItem>
                ))}
              </Select>
            </FormControl>
            <FormControl size="small" fullWidth disabled={!selectedPlatform}>
              <InputLabel>Model</InputLabel>
              <Select
                value={selectedModel}
                label="Model"
                onChange={e => setSelectedModel(e.target.value)}
              >
                {selectedPlatform && availablePlatforms?.[selectedPlatform]?.map(m => (
                  <MenuItem key={m} value={m}>{m}</MenuItem>
                ))}
              </Select>
            </FormControl>
          </Stack>
        </DialogContent>
        <DialogActions sx={{ p: 2 }}>
          <Button onClick={handleCloseDialog} color="inherit">
            Cancel
          </Button>
          <Button 
            onClick={handleCreate} 
            variant="contained" 
            disabled={!newChatTitle.trim() || !selectedPlatform || !selectedModel}
            disableElevation
          >
            Save
          </Button>
        </DialogActions>
      </Dialog>
      <Dialog open={Boolean(deleteConfirmId)} onClose={() => setDeleteConfirmId(null)}>
        <DialogTitle>Delete chat?</DialogTitle>
        <DialogContent>
          <Typography>Are you sure you want to delete this chat? This action cannot be undone.</Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDeleteConfirmId(null)}>Cancel</Button>
          <Button onClick={handleConfirmDelete} color="error" variant="contained" autoFocus>
            Delete
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};
