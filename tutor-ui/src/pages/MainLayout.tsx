import React, { useState } from "react";
import { Box, IconButton, Tooltip, Paper } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import { ChatSidebar } from "../components/ChatSidebar";
import { ChatHistoryPanel } from "../components/ChatHistoryPanel"; 
import { VoiceChatPanel } from "../components/VoiceChatPanel";

export const MainLayout: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);

  const handleToggleHistory = (chatId: string) => {
    if (selectedChatId === chatId) {
      setIsHistoryOpen(!isHistoryOpen);
    } else {
      setSelectedChatId(chatId);
      setIsHistoryOpen(true);
    }
  };

  return (
    <Box sx={{ display: 'flex', height: '100vh', width: '100vw', overflow: 'hidden', bgcolor: 'background.default' }}>
      <Box 
        sx={{
          width: isSidebarOpen ? '20vw' : '0', 
          minWidth: isSidebarOpen ? '250px' : '0',
          transition: 'width 0.3s ease, min-width 0.3s ease',
          borderRight: isSidebarOpen ? 1 : 0,
          borderColor: 'divider',
          bgcolor: 'background.paper',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0
        }}
      >
        <Box sx={{ width: '100%', minWidth: '250px', height: '100%' }}>
          <ChatSidebar 
            selectedChatId={selectedChatId} 
            onSelectChat={(id) => {
              setSelectedChatId(id);
              setIsHistoryOpen(false); 
            }}
            isHistoryOpen={isHistoryOpen}
            onToggleHistory={handleToggleHistory}
          />
        </Box>
      </Box>
      
      <Box
        sx={{
          width: (isHistoryOpen && selectedChatId) ? '40vw' : '0',
          minWidth: (isHistoryOpen && selectedChatId) ? '350px' : '0',
          transition: 'width 0.3s ease, min-width 0.3s ease',
          borderRight: (isHistoryOpen && selectedChatId) ? 1 : 0,
          borderColor: 'divider',
          bgcolor: 'background.default',
          overflow: 'hidden',
          display: 'flex',
          flexDirection: 'column',
          flexShrink: 0
        }}
      >
        <Box sx={{ width: '100%', minWidth: '350px', height: '100%' }}>
          <ChatHistoryPanel chatId={selectedChatId} />
        </Box>
      </Box>

      <Box sx={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', bgcolor: 'background.default', overflow: 'hidden' }}>
        <Box sx={{ position: 'absolute', top: 16, left: 16, zIndex: 10 }}>
          <Tooltip title={isSidebarOpen ? "Hide sidebar" : "Open sidebar"} placement="right">
            <Paper elevation={isSidebarOpen ? 0 : 2} sx={{ borderRadius: '50%' }}>
              <IconButton 
                onClick={toggleSidebar}
                color="primary"
                sx={{ 
                  bgcolor: isSidebarOpen ? 'transparent' : 'background.paper',
                  '&:hover': { bgcolor: 'action.hover' }
                }}
              >
                {isSidebarOpen ? <ChevronLeftIcon /> : <MenuIcon />}
              </IconButton>
            </Paper>
          </Tooltip>
        </Box>
        <Box sx={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
          <VoiceChatPanel chatId={selectedChatId} />
        </Box>
      </Box>
    </Box>
  );
};
