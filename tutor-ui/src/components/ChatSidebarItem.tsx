import React from "react";
import { ListItem, ListItemButton, ListItemText, Stack, Tooltip, IconButton } from "@mui/material";
import Delete from "@mui/icons-material/Delete";
import FileOpenIcon from '@mui/icons-material/FileOpen';
import CloseFullscreenIcon from '@mui/icons-material/CloseFullscreen';
import { Chat } from "../api/chat";

interface ChatItemProps {
  chat: Chat;
  isSelected: boolean;
  isHistoryOpen: boolean;
  onSelect: (id: string) => void;
  onToggleHistory: (chatId: string) => void;
  onDelete: (e: React.MouseEvent, chatId: string) => void;
}

export const ChatSidebarItem: React.FC<ChatItemProps> = ({ 
  chat, isSelected, isHistoryOpen, onSelect, onToggleHistory, onDelete 
}) => {
  const isThisChatHistoryOpen = isSelected && isHistoryOpen;

  return (
    <ListItem 
      disablePadding
      sx={{ mb: 0.5 }} 
      secondaryAction={
        <Stack direction="row" spacing={0}>
          <Tooltip title={isThisChatHistoryOpen ? "Close history" : "Open history"}>
            <IconButton 
              edge="end" 
              onClick={(e) => {
                e.stopPropagation();
                onToggleHistory(chat.id);
              }}
              color={isThisChatHistoryOpen ? "primary" : "default"}
            >
              {isThisChatHistoryOpen ? <CloseFullscreenIcon /> : <FileOpenIcon />}
            </IconButton>
          </Tooltip>
          <Tooltip title="Delete chat">
            <IconButton edge="end" onClick={(e) => onDelete(e, chat.id)}>
              <Delete />
            </IconButton>
          </Tooltip>
        </Stack>
      }
    >
      <ListItemButton 
        selected={isSelected}
        onClick={() => onSelect(chat.id)}
        sx={{ borderRadius: 1, pr: 10 }}
      >
        <ListItemText 
          primary={chat.title} 
          secondary={chat.model} 
        />
      </ListItemButton>
    </ListItem>
  );
};
