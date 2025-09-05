import React, { useState } from 'react';
import { ArrowLeft, Plus, Sparkles, Loader2 } from 'lucide-react';
import { dummyMessages, aiSuggestions } from "./dummyData";

const NewChat = ({ onBack, onCreate }) => {
  const [participantName, setParticipantName] = useState('');
  const [showIcebreaker, setShowIcebreaker] = useState(false);
  const [loadingIcebreaker, setLoadingIcebreaker] = useState(false);
  const [selectedIcebreaker, setSelectedIcebreaker] = useState('');

  const handleGenerateIcebreaker = () => {
    setLoadingIcebreaker(true);
    setTimeout(() => {
      setLoadingIcebreaker(false);
      setShowIcebreaker(true);
    }, 1200);
  };

  const handleStartChat = () => {
    if (participantName.trim()) {
      onCreate(participantName, selectedIcebreaker);
    }
  };

  return (
    <div className="flex-1 bg-white h-screen flex flex-col">
      {/* Header */}
      <div className="px-6 py-4 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <button
            onClick={onBack}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-lg font-semibold text-gray-900">New Chat</h2>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-md mx-auto px-6 py-12 flex-1 overflow-y-auto"
        style={{ minHeight: 0 }}>
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
            <Plus className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">Start a New Conversation</h3>
          <p className="text-gray-600">Connect with your team members and get AI-powered conversation starters.</p>
        </div>

        {/* Participant Input */}
        <div className="space-y-4">
          <div>
            <label htmlFor="participant" className="block text-sm font-medium text-gray-700 mb-2">
              Who would you like to chat with?
            </label>
            <input
              id="participant"
              type="text"
              value={participantName}
              onChange={(e) => setParticipantName(e.target.value)}
              placeholder="Enter name or email..."
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
            />
          </div>

          {/* AI Icebreaker Generator */}
          <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-medium text-gray-900 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                AI Icebreaker Generator
              </h4>
            </div>
            <p className="text-sm text-gray-600 mb-4">
              Let AI suggest a friendly conversation starter to break the ice.
            </p>
            <button
              onClick={handleGenerateIcebreaker}
              disabled={loadingIcebreaker}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-lg hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all font-medium"
            >
              {loadingIcebreaker ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4" />
                  Generate Icebreaker
                </>
              )}
            </button>
          </div>

          {/* Icebreaker Suggestions */}
          {showIcebreaker && (
            <div className="border border-purple-200 rounded-lg p-4 bg-gradient-to-r from-purple-50 to-blue-50 animate-fadeIn">
              <h4 className="font-medium text-gray-900 mb-3 flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-600" />
                Suggested Icebreakers
              </h4>
              <div className="space-y-2">
                {aiSuggestions.icebreakers.map((icebreaker, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedIcebreaker(icebreaker)}
                    className={`w-full text-left p-3 border rounded-lg transition-all text-sm ${
                      selectedIcebreaker === icebreaker
                        ? 'border-purple-300 bg-purple-100'
                        : 'border-gray-200 bg-white hover:border-purple-200 hover:bg-purple-50'
                    }`}
                  >
                    {icebreaker}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Selected Message Preview */}
          {selectedIcebreaker && (
            <div className="border border-blue-200 rounded-lg p-4 bg-blue-50">
              <h4 className="font-medium text-gray-900 mb-2">Your opening message:</h4>
              <p className="text-sm text-gray-700 italic">"{selectedIcebreaker}"</p>
            </div>
          )}

          {/* Start Chat Button */}
          <button
            onClick={handleStartChat}
            disabled={!participantName.trim()}
            className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors font-medium"
          >
            Start Chat
          </button>
        </div>
      </div>
    </div>
  );
};

export default NewChat;