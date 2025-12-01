import React from 'react';
import { Server } from '../types';
import { Plus, Compass } from 'lucide-react';

interface ServerSidebarProps {
  servers: Server[];
  selectedServerId: string;
  onSelectServer: (id: string) => void;
}

export const ServerSidebar: React.FC<ServerSidebarProps> = ({ servers, selectedServerId, onSelectServer }) => {
  return (
    <div className="w-[72px] bg-[#1E1F22] flex flex-col items-center py-3 space-y-2 overflow-y-auto hidden sm:flex shrink-0">
      {/* Home / DM Icon */}
      <div className="group relative flex items-center justify-center">
        <div className="absolute left-0 w-[4px] bg-white rounded-r-full transition-all duration-200 h-[8px] opacity-0 group-hover:opacity-100 group-hover:h-[20px]" />
        <button className="w-[48px] h-[48px] bg-[#313338] hover:bg-[#5865F2] rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center text-gray-200 hover:text-white group-active:translate-y-[1px]">
           <img src="https://assets-global.website-files.com/6257adef93867e56f84d3092/636e0a6a49cf127bf92de1e2_icon_clyde_blurple_RGB.png" alt="Home" className="w-7 h-5 object-contain transition-all grayscale hover:grayscale-0" style={{filter: 'brightness(200%)'}} />
        </button>
      </div>

      <div className="w-8 h-[2px] bg-[#35363C] rounded-lg mx-auto" />

      {/* Server List */}
      {servers.map((server) => {
        const isSelected = selectedServerId === server.id;
        return (
          <div key={server.id} className="group relative flex items-center justify-center w-full">
            {/* Selection Pill */}
            <div 
              className={`absolute left-0 w-[4px] bg-white rounded-r-full transition-all duration-200 
                ${isSelected ? 'h-[40px] opacity-100' : 'h-[8px] opacity-0 group-hover:opacity-100 group-hover:h-[20px]'}`}
            />
            
            <button 
              onClick={() => onSelectServer(server.id)}
              className={`w-[48px] h-[48px] transition-all duration-200 flex items-center justify-center overflow-hidden group-active:translate-y-[1px]
                ${isSelected ? 'rounded-[16px] outline outline-2 outline-offset-2 outline-green-600' : 'rounded-[24px] hover:rounded-[16px] hover:bg-[#5865F2]'}`}
            >
              <img src={server.icon} alt={server.name} className="w-full h-full object-cover" />
            </button>
          </div>
        );
      })}

      <div className="w-8 h-[2px] bg-[#35363C] rounded-lg mx-auto" />

      {/* Add Server Button */}
      <div className="group relative flex items-center justify-center">
         <div className="absolute left-0 w-[4px] bg-white rounded-r-full transition-all duration-200 h-[8px] opacity-0 group-hover:opacity-100 group-hover:h-[20px]" />
        <button className="w-[48px] h-[48px] bg-[#313338] hover:bg-[#23A559] group-hover:text-white text-[#23A559] rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center">
          <Plus size={24} />
        </button>
      </div>

       {/* Explore Button */}
       <div className="group relative flex items-center justify-center">
         <div className="absolute left-0 w-[4px] bg-white rounded-r-full transition-all duration-200 h-[8px] opacity-0 group-hover:opacity-100 group-hover:h-[20px]" />
        <button className="w-[48px] h-[48px] bg-[#313338] hover:bg-[#23A559] group-hover:text-white text-[#23A559] rounded-[24px] hover:rounded-[16px] transition-all duration-200 flex items-center justify-center">
          <Compass size={24} />
        </button>
      </div>

    </div>
  );
};