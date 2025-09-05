import React, { useState } from 'react';
import { ArrowLeft, Send, Sparkles, MessageSquare, Loader2 } from 'lucide-react';
import { dummyMessages, aiSuggestions } from './dummyData.js';

const ChatWindow = ({ chatId, onBack }) => {
  const [message, setMessage] = useState('');
  const [showSummary, setShowSummary] = useState(false);
  const [showReplies, setShowReplies] = useState(false);
  const [loadingSummary, setLoadingSummary] = useState(false);
  const [loadingReplies, setLoadingReplies] = useState(false);
  
  const messages = dummyMessages[chatId] || [];
  
  const getChatName = (id) => {
    const chatNames = {
      1: "Product Team",
      2: "Sarah Chen",
      3: "Engineering",
      4: "Marketing Sprint",
      5: "Alex Rodriguez"
    };
    return chatNames[id] || "Chat";
  };
  
  const chatName = getChatName(chatId);

  const handleSummarize = () => {
    setLoadingSummary(true);
    setTimeout(() => {
      setLoadingSummary(false);
      setShowSummary(true);
    }, 1500);
  };

  const handleSmartReply = () => {
    setLoadingReplies(true);
    setTimeout(() => {
      setLoadingReplies(false);
      setShowReplies(true);
    }, 1200);
  };

  const handleSendMessage = () => {
    if (message.trim()) {
      setMessage('');
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-white">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200 bg-white">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors lg:hidden"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <div>
              <h2 className="font-semibold text-gray-900">{chatName}</h2>
              <p className="text-sm text-gray-500">3 members • 2 online</p>
            </div>
          </div>

          {/* AI Controls */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleSummarize}
              disabled={loadingSummary}
              className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
            >
              {loadingSummary ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
              Summarize
            </button>
            <button
              onClick={handleSmartReply}
              disabled={loadingReplies}
              className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-green-600 to-teal-600 text-white rounded-lg hover:from-green-700 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
            >
              {loadingReplies ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <MessageSquare className="w-4 h-4" />
              )}
              Smart Reply
            </button>
          </div>
        </div>
      </div>

      {/* AI Summary */}
      {showSummary && (
        <div className="mx-6 mt-4 p-4 bg-gradient-to-r from-purple-50 to-blue-50 border border-purple-200 rounded-lg">
          <div className="flex items-start gap-3">
            <div className="p-2 bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="font-semibold text-gray-900 mb-2">AI Summary</h3>
              <p className="text-sm text-gray-700 leading-relaxed">
                {aiSuggestions.summary}
              </p>
            </div>
            <button
              onClick={() => setShowSummary(false)}
              className="text-gray-400 hover:text-gray-600 text-sm"
            >
              ×
            </button>
          </div>
        </div>
      )}

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.isOwn ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex items-start gap-3 max-w-xl ${msg.isOwn ? 'flex-row-reverse' : ''}`}>
              {!msg.isOwn && (
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-medium text-xs flex-shrink-0">
                  {msg.avatar}
                </div>
              )}
              <div className={`flex flex-col ${msg.isOwn ? 'items-end' : 'items-start'}`}>
                {!msg.isOwn && (
                  <span className="text-xs text-gray-600 font-medium mb-1">
                    {msg.sender}
                  </span>
                )}
                <div
                  className={`px-4 py-2.5 rounded-2xl ${
                    msg.isOwn
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-900'
                  } ${msg.isOwn ? 'rounded-br-md' : 'rounded-bl-md'}`}
                >
                  <p className="text-sm leading-relaxed">{msg.message}</p>
                </div>
                <span className="text-xs text-gray-500 mt-1">{msg.time}</span>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Smart Reply Suggestions */}
      {showReplies && (
        <div className="mx-6 mb-4 p-4 bg-gradient-to-r from-green-50 to-teal-50 border border-green-200 rounded-lg">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-gray-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-green-600" />
              Smart Reply Suggestions
            </h3>
            <button
              onClick={() => setShowReplies(false)}
              className="text-gray-400 hover:text-gray-600 text-sm"
            >
              ×
            </button>
          </div>
          <div className="space-y-2">
            {aiSuggestions.smartReplies.map((reply, index) => (
              <button
                key={index}
                onClick={() => {
                  setMessage(reply);
                  setShowReplies(false);
                }}
                className="w-full text-left p-3 bg-white border border-green-200 rounded-lg hover:bg-green-50 hover:border-green-300 transition-colors text-sm"
              >
                {reply}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Message Input */}
      <div className="px-6 py-4 border-t border-gray-200 bg-white">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Type your message..."
              className="w-full px-4 py-3 bg-gray-50 border-0 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all text-sm"
            />
          </div>
          <button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;