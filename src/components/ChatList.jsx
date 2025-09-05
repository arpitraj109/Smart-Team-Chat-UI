import React from 'react';
import { MessageCircle, Search, Plus, Circle } from 'lucide-react';
import { dummyChats } from './dummyData';

const ChatList = ({ onChatSelect, onNewChat }) => {
  return (
    <div className="w-80 bg-white border-r border-gray-200 flex flex-col h-screen">
      {/* Header */}
      <div className="p-6 border-b border-gray-100">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <MessageCircle className="w-6 h-6 text-blue-600" />
            Team Chat
          </h1>
          <button
            onClick={onNewChat}
            className="p-2 hover:bg-blue-50 rounded-full transition-colors group"
            title="New Chat"
          >
            <Plus className="w-5 h-5 text-blue-600 group-hover:text-blue-700" />
          </button>
        </div>
        
        {/* Search */}
        <div className="relative">
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 transform -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search conversations..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border-0 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all"
          />
        </div>
      </div>

      {/* Chat List */}
      <div className="flex-1 overflow-y-auto">
        {dummyChats.map((chat) => (
          <div
            key={chat.id}
            onClick={() => onChatSelect(chat.id)}
            className="p-4 border-b border-gray-50 hover:bg-gray-50 cursor-pointer transition-colors group"
          >
            <div className="flex items-center space-x-3">
              {/* Avatar */}
              <div className="relative flex-shrink-0">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium text-sm">
                  {chat.avatar}
                </div>
                {chat.online && (
                  <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 rounded-full border-2 border-white flex items-center justify-center">
                    <Circle className="w-2 h-2 fill-current" />
                  </div>
                )}
              </div>

              {/* Chat Info */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between mb-1">
                  <h3 className="font-semibold text-gray-900 truncate text-sm">
                    {chat.name}
                  </h3>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{chat.time}</span>
                    {chat.unread > 0 && (
                      <span className="bg-blue-600 text-white text-xs rounded-full px-2 py-0.5 min-w-[1.25rem] h-5 flex items-center justify-center font-medium">
                        {chat.unread}
                      </span>
                    )}
                  </div>
                </div>
                <p className="text-sm text-gray-600 truncate leading-relaxed">
                  {chat.lastMessage}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* AI Status Indicator */}
      <div className="p-4 border-t border-gray-100">
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
          <span>AI Assistant Active</span>
        </div>
      </div>
    </div>
  );
}

export default ChatList;