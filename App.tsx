import React, { useState, useEffect } from 'react';
import { ServerSidebar } from './components/ServerSidebar';
import { ChannelSidebar } from './components/ChannelSidebar';
import { ChatArea } from './components/ChatArea';
import { UserSidebar } from './components/UserSidebar';
import { Server, Message, User } from './types';
import { INITIAL_SERVERS, INITIAL_MESSAGES, MOCK_USERS, CURRENT_USER } from './constants';

const App: React.FC = () => {
  const [servers, setServers] = useState<Server[]>(INITIAL_SERVERS);
  const [selectedServerId, setSelectedServerId] = useState<string>(INITIAL_SERVERS[0].id);
  const [selectedChannelId, setSelectedChannelId] = useState<string>(INITIAL_SERVERS[0].channels[2].id); // Default to General
  const [messages, setMessages] = useState<Record<string, Message[]>>(INITIAL_MESSAGES);
  
  // Combine current user with mock users
  const allUsers: User[] = [CURRENT_USER, ...MOCK_USERS];

  const currentServer = servers.find(s => s.id === selectedServerId) || servers[0];
  const currentChannel = currentServer.channels.find(c => c.id === selectedChannelId) || currentServer.channels[0];
  
  const currentMessages = messages[selectedChannelId] || [];

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: Date.now().toString(),
      content: text,
      authorId: CURRENT_USER.id,
      timestamp: new Date().toISOString()
    };
    
    setMessages(prev => ({
      ...prev,
      [selectedChannelId]: [...(prev[selectedChannelId] || []), newMessage]
    }));
  };

  const handleReceiveMessage = (msg: Message) => {
    setMessages(prev => ({
      ...prev,
      [selectedChannelId]: [...(prev[selectedChannelId] || []), msg]
    }));
  };

  return (
    <div className="flex h-screen w-full bg-[#313338] overflow-hidden text-[#dbdee1]">
      <ServerSidebar 
        servers={servers} 
        selectedServerId={selectedServerId} 
        onSelectServer={(id) => {
          setSelectedServerId(id);
          // Auto-select first text channel of the new server
          const newServer = servers.find(s => s.id === id);
          if (newServer) {
            const firstChannel = newServer.channels.find(c => c.type === 'text');
            if (firstChannel) setSelectedChannelId(firstChannel.id);
          }
        }} 
      />
      
      <ChannelSidebar 
        server={currentServer} 
        selectedChannelId={selectedChannelId} 
        currentUser={CURRENT_USER}
        onSelectChannel={setSelectedChannelId} 
      />
      
      <ChatArea 
        channel={currentChannel}
        messages={currentMessages}
        allUsers={allUsers}
        onSendMessage={handleSendMessage}
        onReceiveMessage={handleReceiveMessage}
      />
      
      <UserSidebar users={allUsers} />
    </div>
  );
};

export default App;
