export type MeetUUser = {
  id: string
  name: string
  handle: string
  avatar: string
  verified?: boolean
  seen?: boolean
}

type MeetUPostBase = {
  id: string
  author: MeetUUser
  location?: string
  time: string
  caption: string
  likes: number
  reposts: number
  comments: number
  bookmarks: number
  shares: number
  likedBy: string[]
  previewComment: { author: string; text: string }
}

export type MeetUPost = MeetUPostBase & (
  | { type: 'image'; image: string }
  | { type: 'video'; video: string; poster: string; duration: string; image?: never }
  | { type: 'text'; image?: never }
)

const photo = (id: string, width = 900) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=82`

export const me: MeetUUser = {
  id: 'me',
  name: 'TshEpiso M',
  handle: '@tshepiso_m',
  avatar: photo('photo-1534528741775-53994a69daeb', 160),
}

export const stories: MeetUUser[] = [
  { id: 'zan', name: 'ZaneleM', handle: '@zanele_m', avatar: photo('photo-1531123897727-8f129e1688ce', 160), seen: false },
  { id: 'thabo', name: 'Thabo_97', handle: '@thabo_97', avatar: photo('photo-1500648767791-00dcc994a43e', 160), seen: false },
  { id: 'neo', name: 'Neo_Kay', handle: '@neo_kay', avatar: photo('photo-1524504388940-b1c1722653e1', 160), seen: true },
  { id: 'lerato', name: 'LeratoM', handle: '@lerato_m', avatar: photo('photo-1534528741775-53994a69daeb', 160), seen: false },
  { id: 'mpho', name: 'Mpho_R', handle: '@mpho_r', avatar: photo('photo-1506794778202-cad84cf45f1d', 160), seen: true },
]

export const posts: MeetUPost[] = [
  {
    id: 'post-1',
    type: 'image',
    author: { ...stories[0], verified: true },
    location: 'Cape Town, South Africa',
    time: '2h',
    caption: 'A little golden hour never hurt anybody. Saving this one for the days that need a reminder to slow down. #GoldenHour #CapeTown',
    image: photo('photo-1470252649378-9c29740c9fa8'),
    likes: 842,
    reposts: 46,
    comments: 127,
    bookmarks: 183,
    shares: 29,
    likedBy: ['Thabo_97', 'Neo_Kay'],
    previewComment: { author: 'Neo_Kay', text: 'This view is beautiful!' },
  },
  {
    id: 'post-video-demo',
    type: 'video',
    author: { ...stories[2] },
    location: 'Pretoria, South Africa',
    time: '35m',
    caption: 'Demo video: a quiet garden moment. #MeetUVideo',
    video: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
    poster: photo('photo-1470252649378-9c29740c9fa8'),
    duration: '0:05',
    likes: 326,
    reposts: 12,
    comments: 24,
    bookmarks: 41,
    shares: 8,
    likedBy: ['LeratoM', 'Thabo_97'],
    previewComment: { author: 'LeratoM', text: 'Such a peaceful moment.' },
  },
  {
    id: 'post-2',
    type: 'image',
    author: { ...stories[1], verified: true },
    location: 'Johannesburg, South Africa',
    time: '4h',
    caption: 'Weekend plans: good music, good people, and absolutely nowhere to be. ✨',
    image: photo('photo-1519608487953-e999c86e7455'),
    likes: 516,
    reposts: 24,
    comments: 38,
    bookmarks: 96,
    shares: 14,
    likedBy: ['LeratoM'],
    previewComment: { author: 'Mpho_R', text: 'This is the energy!' },
  },
  {
    id: 'post-3',
    type: 'text',
    author: { ...stories[2] },
    location: 'Johannesburg, South Africa',
    time: '1h',
    caption: 'A reminder to make space for the small moments. What’s one good thing that happened today? #DailyReflection',
    likes: 213,
    reposts: 8,
    comments: 19,
    bookmarks: 54,
    shares: 3,
    likedBy: ['LeratoM', 'Mpho_R'],
    previewComment: { author: 'LeratoM', text: 'A sunny afternoon with my family.' },
  },
]

export const messageRequests = [
  { id: 'request-1', user: stories[4], preview: 'Hey! I loved your photos from Cape Town. Would love to connect.', time: '12m' },
  { id: 'request-2', user: stories[1], preview: 'Are you going to the weekend market?', time: '1h' },
  { id: 'request-3', user: stories[3], preview: 'Your post about local music made my day.', time: '3h' },
]

export const conversations = [
  { id: 'chat-1', isGroup: false as const, name: stories[0].name, user: stories[0], participants: [stories[0]], preview: 'Hey! How are you?', time: '2m', unread: 2 },
  { id: 'group-chat-1', isGroup: true as const, name: 'Weekend plans', user: stories[0], participants: [stories[0], stories[1], stories[2]], preview: 'Zanele: Saturday works for me', time: '8m', unread: 3 },
  { id: 'chat-2', isGroup: false as const, name: stories[1].name, user: stories[1], participants: [stories[1]], preview: 'Sounds good!', time: '12m', unread: 1 },
  { id: 'group-chat-2', isGroup: true as const, name: 'Campus crew', user: stories[1], participants: [stories[1], stories[3], stories[4]], preview: 'Lerato: See you all there!', time: '36m', unread: 0 },
  { id: 'chat-3', isGroup: false as const, name: stories[2].name, user: stories[2], participants: [stories[2]], preview: 'See you later!', time: '1h', unread: 0 },
  { id: 'group-chat-3', isGroup: true as const, name: 'Cape Town foodies', user: stories[0], participants: [stories[0], stories[2], stories[4]], preview: 'Neo: Found a great spot downtown', time: '2h', unread: 0 },
  { id: 'chat-4', isGroup: false as const, name: stories[3].name, user: stories[3], participants: [stories[3]], preview: 'Okay, thanks!', time: '2h', unread: 0 },
]

export type ConversationMessage = {
  id: string
  text: string
  time: string
  direction: 'incoming' | 'outgoing'
  status?: 'sent' | 'read'
}

export const conversationMessages: Record<string, ConversationMessage[]> = {
  'chat-1': [
    { id: 'chat-1-message-1', text: 'Hey! How are you doing?', time: '9:12 AM', direction: 'incoming' },
    { id: 'chat-1-message-2', text: "I'm good! Just studying. How about you?", time: '9:14 AM', direction: 'outgoing', status: 'read' },
    { id: 'chat-1-message-3', text: "Same here. Let's catch up later today?", time: '9:16 AM', direction: 'incoming' },
    { id: 'chat-1-message-4', text: 'Sounds good! What time?', time: '9:17 AM', direction: 'outgoing', status: 'read' },
    { id: 'chat-1-message-5', text: 'Maybe around 6pm?', time: '9:18 AM', direction: 'incoming' },
  ],
  'chat-2': [
    { id: 'chat-2-message-1', text: 'Are we still meeting after class?', time: '12:08 PM', direction: 'outgoing', status: 'read' },
    { id: 'chat-2-message-2', text: 'Sounds good!', time: '12:12 PM', direction: 'incoming' },
  ],
  'chat-3': [
    { id: 'chat-3-message-1', text: 'Thanks for coming through today.', time: '11:42 AM', direction: 'outgoing', status: 'read' },
    { id: 'chat-3-message-2', text: 'See you later!', time: '11:46 AM', direction: 'incoming' },
  ],
  'chat-4': [
    { id: 'chat-4-message-1', text: 'I sent you the details we discussed.', time: '10:25 AM', direction: 'outgoing', status: 'read' },
    { id: 'chat-4-message-2', text: 'Okay, thanks!', time: '10:29 AM', direction: 'incoming' },
  ],
}
