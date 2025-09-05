import React, { useState } from 'react';
import ChatList from './components/ChatList';
import ChatWindow from './components/ChatWindow';
import NewChat from './components/NewChat';


const initialChats = [
  {
    id: 1,
    name: "Product Team",
    lastMessage: "Let's finalize the Q1 roadmap tomorrow.",
    time: "2m ago",
    messages: [],
    unread: 3,
  },
];

function App() {
  const [currentView, setCurrentView] = useState('list');
  const [selectedChatId, setSelectedChatId] = useState(null);
  const [chats, setChats] = useState(initialChats);

  const handleChatSelect = (chatId) => {
  setChats(chats =>
    chats.map(chat =>
      chat.id === chatId ? { ...chat, unread: 0 } : chat
    )
  );
  setSelectedChatId(chatId);
  setCurrentView('chat');
};

  const handleNewChat = () => {
    setCurrentView('new');
  };

  const handleBack = () => {
    setCurrentView('list');
    setSelectedChatId(null);
  };
 const handleCreateChat = (name, icebreaker) => {
  const newChat = {
    id: Date.now(),
    name,
    lastMessage: icebreaker || '',
    time: new Date().toLocaleTimeString(),
    messages: icebreaker
      ? [{ sender: 'me', text: icebreaker, time: new Date().toLocaleTimeString() }]
      : [],
  };
  setChats([newChat, ...chats]);
  setSelectedChatId(newChat.id);
  setCurrentView('chat'); 
};

  return (
    <div className="h-screen bg-gray-100 flex overflow-hidden">
      {/* Mobile: Show only current view */}
      <div className="lg:hidden w-full flex">
        {currentView === 'list' && (
          <ChatList onChatSelect={handleChatSelect} onNewChat={handleNewChat} />
        )}
        {currentView === 'chat' && selectedChatId && (
          <ChatWindow chatId={selectedChatId} onBack={handleBack} />
        )}
        {currentView === 'new' && (
          <NewChat onBack={handleBack} onCreate={handleCreateChat} />
        )}
      </div>

      {/* Desktop: Show sidebar + main content */}
      <div className="hidden lg:flex w-full">
        <ChatList onChatSelect={handleChatSelect} onNewChat={handleNewChat} />
        
        {currentView === 'chat' && selectedChatId ? (
          <ChatWindow chatId={selectedChatId} onBack={handleBack} />
        ) : currentView === 'new' ? (
          <NewChat onBack={handleBack} onCreate={handleCreateChat} />
        ) : (
          <div className="flex-1 flex items-center justify-center bg-gray-50">
            <div className="text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4 opacity-20">
                <div className="w-12 h-12 border-4 border-white rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">Welcome to Team Chat</h3>
              <p className="text-gray-600 max-w-sm mx-auto">
                Select a conversation from the sidebar to start chatting, or create a new chat with AI-powered suggestions.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;