import React from 'react';
import { User } from '../types';

interface UserSidebarProps {
  users: User[];
}

export const UserSidebar: React.FC<UserSidebarProps> = ({ users }) => {
  const onlineUsers = users.filter(u => u.status !== 'offline');
  const offlineUsers = users.filter(u => u.status === 'offline');

  const UserRow = ({ user }: { user: User }) => (
    <div className="flex items-center px-2 py-1.5 hover:bg-[#35373C] rounded ml-2 mr-2 cursor-pointer group opacity-90 hover:opacity-100 mb-[1px]">
      <div className="relative mr-3">
        <div className="w-8 h-8 rounded-full overflow-hidden bg-gray-600">
           <img src={user.avatar} alt={user.username} className="w-full h-full object-cover" />
        </div>
        <div className={`absolute bottom-0 right-0 w-3.5 h-3.5 border-[3px] border-[#2B2D31] rounded-full
          ${user.status === 'online' ? 'bg-green-500' : 
            user.status === 'idle' ? 'bg-yellow-500' : 
            user.status === 'dnd' ? 'bg-red-500' : 'bg-gray-500'}`}
        ></div>
      </div>
      <div className="flex flex-col">
        <div className="flex items-center">
            <span className={`font-medium ${user.status === 'offline' ? 'text-[#80848E]' : 'text-[#949BA4] group-hover:text-[#DBDEE1]'}`}>
            {user.username}
            </span>
            {user.isBot && (
                <span className="bg-[#5865F2] text-white text-[9px] px-1 rounded-[3px] flex items-center h-[14px] font-bold ml-1.5 mt-[1px]">BOT</span>
            )}
        </div>
        <span className="text-xs text-[#949BA4] hidden group-hover:block">Playing Gemini API</span>
      </div>
    </div>
  );

  return (
    <div className="w-60 bg-[#2B2D31] hidden lg:flex flex-col overflow-y-auto custom-scrollbar pt-6 shrink-0 border-l border-[#2E3035]">
      {onlineUsers.length > 0 && (
        <div className="mb-6">
          <h3 className="px-4 text-xs font-bold text-[#949BA4] uppercase mb-2">Online — {onlineUsers.length}</h3>
          {onlineUsers.map(user => <UserRow key={user.id} user={user} />)}
        </div>
      )}
      
      {offlineUsers.length > 0 && (
        <div className="mb-6">
          <h3 className="px-4 text-xs font-bold text-[#949BA4] uppercase mb-2">Offline — {offlineUsers.length}</h3>
          {offlineUsers.map(user => <UserRow key={user.id} user={user} />)}
        </div>
      )}
    </div>
  );
};
