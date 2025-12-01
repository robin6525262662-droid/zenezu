export interface User {
  id: string;
  username: string;
  avatar: string;
  status: 'online' | 'idle' | 'dnd' | 'offline';
  discriminator: string; // e.g. #1234
  isBot?: boolean;
}

export interface Message {
  id: string;
  content: string;
  authorId: string;
  timestamp: string; // ISO string
  attachments?: string[];
}

export interface Channel {
  id: string;
  name: string;
  type: 'text' | 'voice';
  categoryId?: string;
}

export interface Category {
  id: string;
  name: string;
}

export interface Server {
  id: string;
  name: string;
  icon: string;
  channels: Channel[];
  categories: Category[];
}

export enum AppStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  ERROR = 'ERROR'
}
