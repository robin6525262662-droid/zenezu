import { User, Server, Message } from './types';

export const CURRENT_USER: User = {
  id: 'current-user',
  username: 'Guest',
  discriminator: '0001',
  avatar: 'https://picsum.photos/id/64/200/200',
  status: 'online'
};

export const MOCK_USERS: User[] = [
  { id: 'u1', username: 'Clyde', discriminator: '0000', avatar: 'https://picsum.photos/id/1/200/200', status: 'online', isBot: true },
  { id: 'u2', username: 'Wumpus', discriminator: '8888', avatar: 'https://picsum.photos/id/2/200/200', status: 'idle' },
  { id: 'u3', username: 'Nelly', discriminator: '1234', avatar: 'https://picsum.photos/id/3/200/200', status: 'dnd' },
  { id: 'u4', username: 'Phumbi', discriminator: '5678', avatar: 'https://picsum.photos/id/4/200/200', status: 'online' },
  { id: 'u5', username: 'Boxxy', discriminator: '9999', avatar: 'https://picsum.photos/id/5/200/200', status: 'offline' },
];

export const INITIAL_SERVERS: Server[] = [
  {
    id: 's1',
    name: 'Midjourney Fan Club',
    icon: 'https://picsum.photos/id/10/200/200',
    categories: [
      { id: 'c1', name: 'Information' },
      { id: 'c2', name: 'Text Channels' },
      { id: 'c3', name: 'Voice Channels' }
    ],
    channels: [
      { id: 'ch1', name: 'welcome', type: 'text', categoryId: 'c1' },
      { id: 'ch2', name: 'announcements', type: 'text', categoryId: 'c1' },
      { id: 'ch3', name: 'general', type: 'text', categoryId: 'c2' },
      { id: 'ch4', name: 'memes', type: 'text', categoryId: 'c2' },
      { id: 'ch5', name: 'showcase', type: 'text', categoryId: 'c2' },
      { id: 'ch6', name: 'Lounge', type: 'voice', categoryId: 'c3' },
    ]
  },
  {
    id: 's2',
    name: 'React Developers',
    icon: 'https://picsum.photos/id/20/200/200',
    categories: [
      { id: 'c4', name: 'General' }
    ],
    channels: [
      { id: 'ch7', name: 'help-react', type: 'text', categoryId: 'c4' },
      { id: 'ch8', name: 'typescript', type: 'text', categoryId: 'c4' },
    ]
  }
];

export const INITIAL_MESSAGES: Record<string, Message[]> = {
  'ch3': [
    { id: 'm1', content: 'Has anyone tried the new Gemini API?', authorId: 'u2', timestamp: new Date(Date.now() - 10000000).toISOString() },
    { id: 'm2', content: 'Yeah, it is incredibly fast!', authorId: 'u4', timestamp: new Date(Date.now() - 5000000).toISOString() },
  ],
  'ch1': [
    { id: 'm3', content: 'Welcome to the server! Read the rules.', authorId: 'u1', timestamp: new Date(Date.now() - 90000000).toISOString() }
  ]
};
