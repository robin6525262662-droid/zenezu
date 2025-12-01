import React from 'react';
import { Server, Channel, User } from '../types';
import { Hash, Volume2, Mic, Headphones, Settings, ChevronDown, Plus } from 'lucide-react';

interface ChannelSidebarProps {
  server: Server;
  selectedChannelId: string;
  currentUser: User;
  onSelectChannel: (id: string) => void;
}

export const ChannelSidebar: React.FC<ChannelSidebarProps> = ({ server, selectedChannelId, currentUser, onSelectChannel }) => {
  return (
    <div className="w-60 bg-[#2B2D31] flex flex-col shrink-0">
      {/* Server Header */}
      <button className="h-12 px-4 flex items-center justify-between shadow-sm hover:bg-[#35373C] transition-colors border-b border-[#1F2023]">
        <h1 className="font-bold text-white truncate max-w-[160px] text-[15px]">{server.name}</h1>
        <ChevronDown size={18} className="text-gray-300" />
      </button>

      {/* Channels List */}
      <div className="flex-1 overflow-y-auto px-2 py-3 custom-scrollbar">
        {server.categories.map((category) => {
          const categoryChannels = server.channels.filter(c => c.categoryId === category.id);
          if (categoryChannels.length === 0) return null;

          return (
            <div key={category.id} className="mb-4">
              <div className="flex items-center justify-between px-2 mb-1 group text-[#949BA4] hover:text-gray-300 cursor-pointer">
                <div className="flex items-center text-xs font-bold uppercase tracking-wide">
                  <ChevronDown size={12} className="mr-0.5" />
                  {category.name}
                </div>
                <Plus size={14} className="opacity-0 group-hover:opacity-100" />
              </div>

              <div className="space-y-[2px]">
                {categoryChannels.map(channel => {
                  const isSelected = selectedChannelId === channel.id;
                  return (
                    <button
                      key={channel.id}
                      onClick={() => onSelectChannel(channel.id)}
                      className={`w-full flex items-center px-2 py-[6px] rounded-[4px] group transition-colors
                        ${isSelected ? 'bg-[#404249] text-white' : 'text-[#949BA4] hover:bg-[#35373C] hover:text-[#DBDEE1]'}`}
                    >
                      {channel.type === 'text' ? (
                        <Hash size={18} className="mr-1.5 text-[#80848E]" />
                      ) : (
                        <Volume2 size={18} className="mr-1.5 text-[#80848E]" />
                      )}
                      <span className={`truncate font-medium ${isSelected ? 'text-white' : ''}`}>
                        {channel.name}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {/* User Status Bar */}
      <div className="bg-[#232428] px-2 py-1.5 flex items-center">
        <div className="group flex items-center py-1 pl-0.5 pr-2 rounded-md hover:bg-[#3F4147] cursor-pointer mr-auto transition-colors">
          <div className="relative mr-2">
            <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-600">
               <img src={currentUser.avatar} alt="User" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 rounded-full border-2 border-[#232428]"></div>
          </div>
          <div className="text-sm">
            <div className="font-semibold text-white leading-tight">{currentUser.username}</div>
            <div className="text-xs text-gray-400 leading-tight">#{currentUser.discriminator}</div>
          </div>
        </div>
        
        <div className="flex items-center">
             <button className="p-1.5 rounded-md hover:bg-[#3F4147] text-gray-200">
                <Mic size={18} />
             </button>
             <button className="p-1.5 rounded-md hover:bg-[#3F4147] text-gray-200">
                <Headphones size={18} />
             </button>
             <button className="p-1.5 rounded-md hover:bg-[#3F4147] text-gray-200">
                <Settings size={18} />
             </button>
        </div>
      </div>
    </div>
  );
};