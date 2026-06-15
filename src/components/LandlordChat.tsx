import React, { useState, useEffect, useRef } from 'react';
import { Property, ChatThread, Message } from '../types';
import { Send, MapPin, Sparkles, MessageCircle, RefreshCw, ChevronLeft, Shield } from 'lucide-react';

interface LandlordChatProps {
  threads: ChatThread[];
  onSendMessage: (propertyId: string, text: string) => Promise<void>;
  activePropertyId?: string;
  onSelectThread: (propertyId: string) => void;
  propertiesList: Property[];
}

export default function LandlordChat({
  threads,
  onSendMessage,
  activePropertyId,
  onSelectThread,
  propertiesList
}: LandlordChatProps) {
  const [inputText, setInputText] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [isMobileListVisible, setIsMobileListVisible] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Active Thread computation
  const activeThread = threads.find(t => t.propertyId === activePropertyId) || threads[0];
  const activeProperty = propertiesList.find(p => p.id === activeThread?.propertyId);

  // Suggested preloaded prompt chips
  const suggestionChips = [
    "Is parking included in the rent?",
    "What is the policy on pets?",
    "Is there a security deposit fee?",
    "When can we schedule a walkthrough?"
  ];

  // Scroll to bottom on new message or typing activation
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeThread?.messages, activeThread?.isTyping, activePropertyId]);

  // Handle auto panel transitions on mobile
  useEffect(() => {
    if (activePropertyId) {
      setIsMobileListVisible(false);
    }
  }, [activePropertyId]);

  const handleSend = async (text: string) => {
    if (!text.trim() || !activeThread || isSending) return;
    
    setIsSending(true);
    setInputText('');
    
    try {
      await onSendMessage(activeThread.propertyId, text);
    } catch (e) {
      console.error(e);
    } finally {
      setIsSending(false);
    }
  };

  const handleSuggestionClick = (chipText: string) => {
    handleSend(chipText);
  };

  // Convert ISO string to human time
  const formatTime = (isoString: string) => {
    const d = new Date(isoString);
    return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl overflow-hidden shadow-2xl h-[560px] grid grid-cols-1 md:grid-cols-12">
      
      {/* Conversations Left Panel Sidebar */}
      <div className={`md:col-span-4 border-r border-slate-800 flex flex-col h-full bg-slate-950/40 ${
        isMobileListVisible ? 'block' : 'hidden md:flex'
      }`}>
        <div className="p-4 border-b border-slate-800 bg-slate-950/60 flex items-center justify-between">
          <div>
            <h4 className="font-sans font-bold text-white text-sm">Secure Channels</h4>
            <p className="text-slate-400 text-[10px] font-sans">Tenant-Landlord Direct Chats</p>
          </div>
          <div className="flex items-center gap-1.5 bg-sky-500/10 text-sky-400 px-2.5 py-0.5 rounded-full border border-sky-500/20 text-[10px] uppercase font-bold font-sans">
            <Shield className="w-3 h-3 stroke-[2.5]" />
            SECURE
          </div>
        </div>

        {/* Thread Row Scroller */}
        <div className="flex-1 overflow-y-auto divide-y divide-slate-850 p-2 space-y-1">
          {threads.map((thread) => {
            const isSelected = activeThread?.propertyId === thread.propertyId;
            const lastMsg = thread.messages[thread.messages.length - 1];
            
            return (
              <button
                key={thread.propertyId}
                onClick={() => {
                  onSelectThread(thread.propertyId);
                  setIsMobileListVisible(false);
                }}
                className={`w-full text-left p-3 rounded-xl transition-all flex gap-3 cursor-pointer items-start ${
                  isSelected ? 'bg-slate-800 border border-slate-700/60' : 'hover:bg-slate-900/60 border border-transparent'
                }`}
              >
                <img
                  src={thread.landlord.avatar}
                  alt={thread.landlord.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-800 shrink-0 mt-0.5"
                  referrerPolicy="no-referrer"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <span className="text-white text-xs font-bold font-sans leading-none truncate">
                      {thread.landlord.name}
                    </span>
                    {lastMsg && (
                      <span className="text-slate-500 text-[9px] font-mono shrink-0">
                        {new Date(lastMsg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    )}
                  </div>
                  <span className="text-sky-400 font-sans text-[10px] truncate block font-medium mt-0.5">
                    {thread.propertyTitle}
                  </span>
                  {lastMsg && (
                    <p className="text-slate-350 text-[11px] font-sans truncate mt-1">
                      {lastMsg.sender === 'tenant' ? 'You: ' : ''}{lastMsg.text}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
          
          {threads.length === 0 && (
            <div className="text-center p-8 text-slate-500 space-y-2 mt-12">
              <MessageCircle className="w-8 h-8 mx-auto opacity-30" />
              <p className="text-xs font-sans">No active threads.</p>
              <p className="text-[10px] font-sans text-slate-600">Open a property card and click "Message" to start a chat.</p>
            </div>
          )}
        </div>
      </div>

      {/* Main active message panel */}
      <div className={`md:col-span-8 flex flex-col h-full bg-slate-900/60 ${
        isMobileListVisible ? 'hidden md:flex' : 'flex'
      }`}>
        {activeThread ? (
          <>
            {/* Header displaying Landlord Profile & Associated Property Summary */}
            <div className="p-4 border-b border-slate-800 bg-slate-950/50 flex items-center justify-between gap-3 relative z-10">
              
              <div className="flex items-center gap-3">
                {/* Back to threads list button (visible only in mobile view) */}
                <button
                  onClick={() => setIsMobileListVisible(true)}
                  className="md:hidden p-1 bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white rounded-lg transition-colors cursor-pointer mr-0.5"
                  title="View channels list"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <img
                  src={activeThread.landlord.avatar}
                  alt={activeThread.landlord.name}
                  className="w-10 h-10 rounded-full object-cover border border-slate-700 shrink-0"
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="text-white text-xs sm:text-sm font-bold font-sans">
                      {activeThread.landlord.name}
                    </span>
                    <span className="text-[9px] bg-slate-800 text-slate-450 border border-slate-750 px-1.5 py-0.5 rounded font-sans tracking-tight">
                      {activeThread.landlord.role}
                    </span>
                  </div>
                  
                  {/* Floating property bio specs */}
                  {activeProperty && (
                    <div className="flex items-center gap-1 text-[10px] text-slate-450 mt-0.5 font-sans">
                      <span className="font-semibold text-slate-300 truncate">
                        {activeProperty.title}
                      </span>
                      <span className="text-slate-600">•</span>
                      <span className="text-sky-400 font-bold shrink-0">
                        ${activeProperty.price.toLocaleString()}/mo
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Status lights indicator */}
              <div className="text-right sm:block hidden">
                <span className="text-emerald-500 font-mono text-[9px] font-bold flex items-center justify-end gap-1 select-none">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
                  ONLINE
                </span>
                <span className="text-slate-400 text-[9px] font-sans mt-0.5 block">
                  Replies {activeThread.landlord.responseTime}
                </span>
              </div>
            </div>

            {/* Scrollable chat content zone */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-none relative">
              {activeThread.messages.map((msg) => {
                const isTenant = msg.sender === 'tenant';
                
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isTenant ? 'justify-end' : 'justify-start'} animate-in fade-in slide-in-from-bottom-1 duration-200`}
                  >
                    <div className={`max-w-[80%] rounded-2xl px-4 py-2.5 shadow-md ${
                      isTenant
                        ? 'bg-sky-500 text-slate-950 rounded-tr-sm'
                        : 'bg-slate-800 text-white rounded-tl-sm border border-slate-750'
                    }`}>
                      <p className="text-xs sm:text-[13px] font-sans leading-relaxed break-words whitespace-pre-line">
                        {msg.text}
                      </p>
                      
                      <div className="flex items-center justify-end gap-1.5 mt-1 select-none">
                        <span className={`text-[8px] font-mono ${isTenant ? 'text-slate-900/60' : 'text-slate-400'}`}>
                          {formatTime(msg.timestamp)}
                        </span>
                        {isTenant && (
                          <span className="text-[7px] font-sans font-bold text-slate-900/40">
                            DELIVERED
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })}

              {/* Landlord typing spinner */}
              {activeThread.isTyping && (
                <div className="flex justify-start items-center gap-2 animate-pulse mb-2 select-none">
                  <img
                    src={activeThread.landlord.avatar}
                    alt={activeThread.landlord.name}
                    className="w-5.5 h-5.5 rounded-full object-cover shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div className="bg-slate-800 text-slate-400 border border-slate-750 rounded-2xl rounded-tl-sm px-3.5 py-2 text-[11px] font-sans flex items-center gap-1.5">
                    <span>{activeThread.landlord.name} is writing</span>
                    <span className="flex gap-0.5 items-baseline">
                      <span className="h-1 w-1 bg-slate-450 rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                      <span className="h-1 w-1 bg-slate-450 rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                      <span className="h-1 w-1 bg-slate-450 rounded-full animate-bounce"></span>
                    </span>
                  </div>
                </div>
              )}
              
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips shelf */}
            <div className="px-4 py-2 bg-slate-950/20 border-t border-slate-850 overflow-x-auto flex gap-2 scrollbar-none select-none">
              {suggestionChips.map((chip, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSuggestionClick(chip)}
                  disabled={isSending || activeThread.isTyping}
                  className="bg-slate-850 hover:bg-slate-800 disabled:opacity-50 text-[10px] text-slate-300 hover:text-white px-3 py-1 rounded-full border border-slate-800 shrink-0 cursor-pointer transition-all transition-colors"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Form messaging field input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend(inputText);
              }}
              className="p-4 border-t border-slate-850 bg-slate-950/50 flex gap-2.5 items-center relative z-10"
            >
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                disabled={isSending || activeThread.isTyping}
                placeholder={`Ask ${activeThread.landlord.name} a question about ${activeProperty?.title || 'the rental'}...`}
                className="flex-1 bg-slate-850 border border-slate-800 rounded-xl px-4 py-3 placeholder:text-slate-500 text-xs sm:text-sm text-white focus:outline-none focus:border-sky-500 transition-colors disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!inputText.trim() || isSending || activeThread.isTyping}
                className="bg-sky-500 hover:bg-sky-400 disabled:bg-slate-800 disabled:opacity-50 text-slate-950 p-3 rounded-xl transition-all cursor-pointer shadow-lg active:scale-95 flex items-center justify-center shrink-0"
              >
                {isSending ? (
                  <RefreshCw className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4 stroke-[2.5]" />
                )}
              </button>
            </form>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8 space-y-4">
            <MessageCircle className="w-12 h-12 text-slate-650 opacity-40 animate-pulse" />
            <div>
              <h5 className="text-white text-base font-bold font-sans">No Conversation Selected</h5>
              <p className="text-slate-500 text-xs mt-1 max-w-[280px] mx-auto leading-relaxed">
                Choose an active landlord conversation from the channel list, or select a property card to start messaging!
              </p>
            </div>
          </div>
        )}
      </div>

    </div>
  );
}
