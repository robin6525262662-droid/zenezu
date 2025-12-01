import React, { useRef, useEffect, useState } from 'react';
import { Channel, Message, User, AppStatus } from '../types';
import { Hash, Bell, Pin, Users, Search, Inbox, CircleHelp, CirclePlus, Gift, Sticker, Smile } from 'lucide-react';
import { generateBotResponse } from '../services/geminiService';
import { CURRENT_USER } from '../constants';

interface ChatAreaProps {
  channel: Channel;
  messages: Message[];
  allUsers: User[];
  onSendMessage: (text: string) => void;
  onReceiveMessage: (msg: Message) => void;
}

export const ChatArea: React.FC<ChatAreaProps> = ({ channel, messages, allUsers, onSendMessage, onReceiveMessage }) => {
  const [inputText, setInputText] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!inputText.trim()) return;
    
    const userMsgContent = inputText;
    setInputText(''); // Clear input immediately
    
    // Add user message
    onSendMessage(userMsgContent);
    setStatus(AppStatus.LOADING);

    // Simulate AI response
    try {
      // Small delay for realism
      await new Promise(resolve => setTimeout(resolve, 600)); 

      const response = await generateBotResponse(
        [...messages, { id: 'temp', content: userMsgContent, authorId: CURRENT_USER.id, timestamp: new Date().toISOString() }], 
        userMsgContent, 
        channel.name,
        allUsers
      );

      const botMsg: Message = {
        id: Date.now().toString(),
        content: response.text,
        authorId: response.authorId,
        timestamp: new Date().toISOString()
      };
      
      onReceiveMessage(botMsg);
    } catch (err) {
      console.error(err);
    } finally {
      setStatus(AppStatus.IDLE);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-[#313338] min-w-0">
      {/* Top Header */}
      <div className="h-12 px-4 flex items-center justify-between border-b border-[#26272D] shadow-sm shrink-0">
        <div className="flex items-center text-white overflow-hidden">
          <Hash size={24} className="text-[#80848E] mr-2 shrink-0" />
          <h3 className="font-bold text-[16px] truncate">{channel.name}</h3>
          <span className="hidden md:block mx-4 h-6 w-[1px] bg-[#3F4147]"></span>
          <span className="hidden md:block text-xs text-[#949BA4] truncate">Welcome to the beginning of the #{channel.name} channel.</span>
        </div>

        <div className="flex items-center space-x-4 text-[#B5BAC1]">
          <Bell size={22} className="hover:text-[#DBDEE1] cursor-pointer hidden sm:block" />
          <Pin size={22} className="hover:text-[#DBDEE1] cursor-pointer hidden sm:block" />
          <Users size={22} className="hover:text-[#DBDEE1] cursor-pointer text-white block lg:hidden" />
          <div className="relative hidden md:block">
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-[#1E1F22] text-sm px-2 py-1 rounded w-36 transition-all focus:w-60 outline-none text-[#DBDEE1] placeholder-[#949BA4]" 
            />
            <Search size={16} className="absolute right-2 top-1.5 text-[#949BA4]" />
          </div>
          <Inbox size={22} className="hover:text-[#DBDEE1] cursor-pointer hidden sm:block" />
          <CircleHelp size={22} className="hover:text-[#DBDEE1] cursor-pointer hidden sm:block" />
        </div>
      </div>

      {/* Messages Area */}
      <div className="flex-1 overflow-y-auto custom-scrollbar flex flex-col px-4 pt-4" ref={scrollRef}>
        {messages.length === 0 && (
            <div className="mt-auto mb-6">
                <div className="w-16 h-16 bg-[#41434A] rounded-full flex items-center justify-center mb-4">
                    <Hash size={40} className="text-white" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-2">Welcome to #{channel.name}!</h2>
                <p className="text-[#B5BAC1]">This is the start of the #{channel.name} channel.</p>
            </div>
        )}

        <div className="flex-1" /> {/* Spacer to push messages down if few */}

        {messages.map((msg, index) => {
          const author = allUsers.find(u => u.id === msg.authorId) || allUsers[0];
          const prevMsg = messages[index - 1];
          // Simple grouping logic: same author, less than 5 minutes apart
          const isGrouped = prevMsg && prevMsg.authorId === msg.authorId && (new Date(msg.timestamp).getTime() - new Date(prevMsg.timestamp).getTime() < 5 * 60 * 1000);

          return (
            <div 
              key={msg.id} 
              className={`group flex pr-4 hover:bg-[#2e3035] -mx-4 px-4 ${isGrouped ? 'py-[2px] mt-0' : 'py-0.5 mt-[17px]'}`}
            >
              {!isGrouped ? (
                <div className="w-[40px] h-[40px] rounded-full overflow-hidden mr-4 cursor-pointer hover:drop-shadow-md shrink-0 mt-0.5">
                  <img src={author.avatar} alt={author.username} className="w-full h-full object-cover" />
                </div>
              ) : (
                <div className="w-[40px] mr-4 text-[10px] text-[#949BA4] opacity-0 group-hover:opacity-100 flex items-center justify-end select-none shrink-0">
                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: true }).replace(/^0/, '')}
                </div>
              )}

              <div className="flex-1 min-w-0">
                {!isGrouped && (
                  <div className="flex items-center mb-0.5">
                    <span className="text-white font-medium hover:underline cursor-pointer mr-1.5">{author.username}</span>
                    {author.isBot && (
                      <span className="bg-[#5865F2] text-white text-[10px] px-1.5 rounded-[3px] flex items-center h-[15px] font-bold mr-1.5">BOT</span>
                    )}
                    <span className="text-xs text-[#949BA4] ml-1">
                      {new Date(msg.timestamp).toLocaleDateString()} {new Date(msg.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                )}
                <p className={`text-[#DBDEE1] leading-[1.375rem] whitespace-pre-wrap break-words ${isGrouped ? '' : ''}`}>
                  {msg.content}
                </p>
              </div>
            </div>
          );
        })}
        
        {status === AppStatus.LOADING && (
            <div className="pl-[56px] py-1">
               <span className="loading-dots text-[#949BA4] text-xs font-bold animate-pulse">
                 Bot is thinking...
               </span>
            </div>
        )}
        <div ref={messagesEndRef} className="h-4" />
      </div>

      {/* Input Area */}
      <div className="px-4 pb-6 pt-2 shrink-0">
        <div className="bg-[#383A40] rounded-lg px-4 py-2.5 flex items-center relative">
          <button className="text-[#B5BAC1] hover:text-[#DBDEE1] mr-3 p-1">
            <CirclePlus size={24} className="bg-[#B5BAC1] text-[#383A40] rounded-full" />
          </button>
          
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder={`Message #${channel.name}`}
            className="bg-transparent text-[#DBDEE1] flex-1 outline-none placeholder-[#949BA4]"
          />
          
          <div className="flex items-center space-x-3 ml-2 text-[#B5BAC1]">
             <Gift size={24} className="hover:text-[#DBDEE1] cursor-pointer" />
             <Sticker size={24} className="hover:text-[#DBDEE1] cursor-pointer" />
             <Smile size={24} className="hover:text-[#DBDEE1] cursor-pointer" />
          </div>
        </div>
        {status === AppStatus.LOADING && (
           <div className="text-xs text-[#949BA4] mt-1 ml-2">AI is typing...</div>
        )}
      </div>
    </div>
  );
};