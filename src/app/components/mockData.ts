export type Category = 'for-you' | 'news' | 'tech' | 'sports' | 'fashion' | 'entertainment';

export interface Post {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  verified: boolean;
  image?: string;
  caption: string;
  likes: number;
  comments: number;
  shares: number;
  timeAgo: string;
  category: Category;
  isSponsored?: boolean;
  tags?: string[];
}

export interface Message {
  id: string;
  username: string;
  displayName: string;
  avatar: string;
  lastMessage: string;
  timeAgo: string;
  unread: number;
  online: boolean;
}

export interface AppNotification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'mention';
  username: string;
  displayName: string;
  avatar: string;
  content: string;
  timeAgo: string;
  read: boolean;
  postImage?: string;
}

export interface Interest {
  id: string;
  label: string;
  emoji: string;
  color: string;
  gradient: string;
}

export const INTERESTS: Interest[] = [
  { id: 'news', label: 'News', emoji: '📰', color: '#fbbf24', gradient: 'from-amber-500 to-yellow-600' },
  { id: 'tech', label: 'Technology', emoji: '💻', color: '#a78bfa', gradient: 'from-violet-500 to-purple-600' },
  { id: 'sports', label: 'Sports', emoji: '🏆', color: '#34d399', gradient: 'from-emerald-400 to-green-600' },
  { id: 'fashion', label: 'Fashion', emoji: '👗', color: '#f472b6', gradient: 'from-pink-400 to-rose-600' },
  { id: 'entertainment', label: 'Entertainment', emoji: '🎬', color: '#fb923c', gradient: 'from-orange-400 to-red-600' },
  { id: 'food', label: 'Food & Cooking', emoji: '🍕', color: '#ef4444', gradient: 'from-red-400 to-orange-600' },
  { id: 'travel', label: 'Travel', emoji: '✈️', color: '#22d3ee', gradient: 'from-cyan-400 to-blue-600' },
  { id: 'art', label: 'Art & Design', emoji: '🎨', color: '#60a5fa', gradient: 'from-blue-400 to-indigo-600' },
  { id: 'fitness', label: 'Health & Fitness', emoji: '💪', color: '#4ade80', gradient: 'from-green-400 to-emerald-600' },
  { id: 'gaming', label: 'Gaming', emoji: '🎮', color: '#c084fc', gradient: 'from-purple-400 to-fuchsia-600' },
  { id: 'music', label: 'Music', emoji: '🎵', color: '#f9a8d4', gradient: 'from-pink-300 to-purple-500' },
  { id: 'finance', label: 'Finance', emoji: '📈', color: '#86efac', gradient: 'from-green-300 to-teal-500' },
];

export const CATEGORY_META: Record<string, { color: string; label: string; emoji: string }> = {
  'for-you': { color: '#22d3ee', label: 'For You', emoji: '✨' },
  news: { color: '#fbbf24', label: 'News', emoji: '📰' },
  tech: { color: '#a78bfa', label: 'Tech', emoji: '💻' },
  sports: { color: '#34d399', label: 'Sports', emoji: '🏆' },
  fashion: { color: '#f472b6', label: 'Fashion', emoji: '👗' },
  entertainment: { color: '#fb923c', label: 'Entertainment', emoji: '🎬' },
};

export const MOCK_POSTS: Record<string, Post[]> = {
  'for-you': [
    {
      id: 'fy1',
      username: 'techcrunch',
      displayName: 'TechCrunch',
      avatar: 'https://picsum.photos/seed/techcrunch/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?w=800&h=600&fit=crop&auto=format',
      caption: 'AI assistants are now handling 40% of enterprise support tickets — and customers can\'t tell the difference. The era of invisible AI is here. 🤖 #AI #Tech #Future',
      likes: 18420,
      comments: 892,
      shares: 2341,
      timeAgo: '2h',
      category: 'tech',
      tags: ['AI', 'Tech', 'Future'],
    },
    {
      id: 'fy2',
      username: 'voguemagazine',
      displayName: 'Vogue',
      avatar: 'https://picsum.photos/seed/vogue/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1572251328450-19c5082bc582?w=800&h=600&fit=crop&auto=format',
      caption: 'Street style at Milan Fashion Week proves that minimalism is anything but boring. Three silhouettes worth watching this season. 🖤',
      likes: 94200,
      comments: 1834,
      shares: 8902,
      timeAgo: '4h',
      category: 'fashion',
      tags: ['Fashion', 'MilanFashionWeek', 'Style'],
    },
    {
      id: 'fy3',
      username: 'espn',
      displayName: 'ESPN',
      avatar: 'https://picsum.photos/seed/espn/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1628779238951-be2c9f2a59f4?w=800&h=600&fit=crop&auto=format',
      caption: 'FINAL: Lakers 118 – Celtics 112. LeBron drops 34 pts, 12 reb, 9 ast in a vintage performance at the Garden. 🏀🔥 #NBA #Lakers',
      likes: 203000,
      comments: 14200,
      shares: 31000,
      timeAgo: '6h',
      category: 'sports',
      tags: ['NBA', 'Lakers', 'Basketball'],
    },
  ],
  news: [
    {
      id: 'n1',
      username: 'theeconomist',
      displayName: 'The Economist',
      avatar: 'https://picsum.photos/seed/economist/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1703381132774-caeab4f6a9db?w=800&h=600&fit=crop&auto=format',
      caption: 'Global inflation eases to 3.2% in May, the lowest since 2021 — but central banks remain cautious about declaring victory too soon. What comes next for interest rates?',
      likes: 8920,
      comments: 1203,
      shares: 4201,
      timeAgo: '1h',
      category: 'news',
      tags: ['Economy', 'Inflation', 'Finance'],
    },
    {
      id: 'n2',
      username: 'bbcnews',
      displayName: 'BBC News',
      avatar: 'https://picsum.photos/seed/bbcnews/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1575507479993-7bb702d5e966?w=800&h=600&fit=crop&auto=format',
      caption: 'World leaders gather in Geneva for emergency climate summit following unprecedented heatwaves across three continents in the past 30 days.',
      likes: 22100,
      comments: 3892,
      shares: 12300,
      timeAgo: '3h',
      category: 'news',
      tags: ['ClimateChange', 'News', 'Politics'],
    },
    {
      id: 'n3',
      username: 'reuters',
      displayName: 'Reuters',
      avatar: 'https://picsum.photos/seed/reuters/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1650984661525-7e6b1b874e47?w=800&h=600&fit=crop&auto=format',
      caption: 'BREAKING: Major tech antitrust ruling reshapes how platforms must handle third-party apps and developer access. Full analysis in link. ⚖️',
      likes: 14300,
      comments: 2103,
      shares: 8900,
      timeAgo: '5h',
      category: 'news',
      tags: ['Tech', 'Antitrust', 'Breaking'],
    },
  ],
  tech: [
    {
      id: 't1',
      username: 'techcrunch',
      displayName: 'TechCrunch',
      avatar: 'https://picsum.photos/seed/techcrunch/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1644088379091-d574269d422f?w=800&h=600&fit=crop&auto=format',
      caption: 'AI assistants are now handling 40% of enterprise support tickets — and customers can\'t tell the difference. The era of invisible AI is here. 🤖',
      likes: 18420,
      comments: 892,
      shares: 2341,
      timeAgo: '2h',
      category: 'tech',
      tags: ['AI', 'Enterprise', 'Future'],
    },
    {
      id: 't2',
      username: 'wired',
      displayName: 'WIRED',
      avatar: 'https://picsum.photos/seed/wired/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1727434032773-af3cd98375ba?w=800&h=600&fit=crop&auto=format',
      caption: 'Inside the chip lab pushing Moore\'s Law to 1nm — we went behind closed doors with the engineers working to maintain silicon\'s impossible pace. 🔬',
      likes: 31000,
      comments: 1400,
      shares: 5600,
      timeAgo: '5h',
      category: 'tech',
      tags: ['Chips', 'Semiconductor', 'Hardware'],
    },
    {
      id: 't3',
      username: 'theverge',
      displayName: 'The Verge',
      avatar: 'https://picsum.photos/seed/theverge/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1667670778881-537035257bd8?w=800&h=600&fit=crop&auto=format',
      caption: 'Hands-on with the next generation of spatial computing: lighter, faster, and finally all-day battery. Is this the wearable moment we\'ve been waiting for? 🥽',
      likes: 45200,
      comments: 3100,
      shares: 9800,
      timeAgo: '8h',
      category: 'tech',
      tags: ['AR', 'XR', 'Wearables'],
    },
  ],
  sports: [
    {
      id: 's1',
      username: 'espn',
      displayName: 'ESPN',
      avatar: 'https://picsum.photos/seed/espn/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1608245449230-4ac19066d2d0?w=800&h=600&fit=crop&auto=format',
      caption: 'Street courts are back. Summer Pro-Am season tips off this weekend across NYC and LA — the place where NBA legends still come to prove a point. 🏀',
      likes: 67800,
      comments: 4200,
      shares: 14000,
      timeAgo: '3h',
      category: 'sports',
      tags: ['Basketball', 'ProAm', 'Summer'],
    },
    {
      id: 's2',
      username: 'nbatopshot',
      displayName: 'NBA Top Shot',
      avatar: 'https://picsum.photos/seed/nba/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1628779238951-be2c9f2a59f4?w=800&h=600&fit=crop&auto=format',
      caption: 'Moment of the game 🔥 Finals Game 4 — this put-back dunk from the rookie is already being called the play of the playoffs. Drop a 🏀 below if you saw it live.',
      likes: 128000,
      comments: 8900,
      shares: 41000,
      timeAgo: '12h',
      category: 'sports',
      tags: ['NBA', 'Finals', 'Basketball'],
    },
    {
      id: 's3',
      username: 'fifaofficial',
      displayName: 'FIFA',
      avatar: 'https://picsum.photos/seed/fifa/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1629901925121-8a141c2a42f4?w=800&h=600&fit=crop&auto=format',
      caption: 'World Cup 2026 draw complete. 48 teams, 16 venues, 3 countries — let the countdown begin. Who do you want your nation to play? ⚽🌍',
      likes: 890000,
      comments: 62000,
      shares: 210000,
      timeAgo: '1d',
      category: 'sports',
      tags: ['WorldCup', 'FIFA', 'Soccer'],
    },
  ],
  fashion: [
    {
      id: 'f1',
      username: 'voguemagazine',
      displayName: 'Vogue',
      avatar: 'https://picsum.photos/seed/vogue/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1572251328450-19c5082bc582?w=800&h=600&fit=crop&auto=format',
      caption: 'Street style at Milan Fashion Week proves minimalism is anything but boring. Three silhouettes worth watching this season. 🖤 #MFW #Fashion',
      likes: 94200,
      comments: 1834,
      shares: 8902,
      timeAgo: '4h',
      category: 'fashion',
      tags: ['MFW', 'Fashion', 'Minimalism'],
    },
    {
      id: 'f2',
      username: 'highsnobiety',
      displayName: 'Highsnobiety',
      avatar: 'https://picsum.photos/seed/highsnobiety/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1587088155172-e9355df99c30?w=800&h=600&fit=crop&auto=format',
      caption: 'The return of ultra-feminine dressing — not in reaction to anything, just because it looks incredible. Feathers, ruffles, color: fashion is having fun again.',
      likes: 54300,
      comments: 2100,
      shares: 7800,
      timeAgo: '7h',
      category: 'fashion',
      tags: ['Fashion', 'Feminine', 'Style'],
    },
    {
      id: 'f3',
      username: 'hypebeast',
      displayName: 'Hypebeast',
      avatar: 'https://picsum.photos/seed/hypebeast/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1624353656309-8be1a6c457be?w=800&h=600&fit=crop&auto=format',
      caption: 'Drop alert: the collab nobody saw coming — and it sold out in 4 minutes. Here\'s how to enter the restock lottery 👟 Link in bio.',
      likes: 201000,
      comments: 15600,
      shares: 44000,
      timeAgo: '9h',
      category: 'fashion',
      tags: ['Sneakers', 'Drop', 'Streetwear'],
    },
  ],
  entertainment: [
    {
      id: 'e1',
      username: 'pitchfork',
      displayName: 'Pitchfork',
      avatar: 'https://picsum.photos/seed/pitchfork/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=800&h=600&fit=crop&auto=format',
      caption: 'Best New Music: The new record lands like a surprise thunderstorm — sprawling, visceral, and impossible to categorize. 9.1/10. 🎶 Full review at link.',
      likes: 38200,
      comments: 4100,
      shares: 12000,
      timeAgo: '2h',
      category: 'entertainment',
      tags: ['Music', 'NewRelease', 'Review'],
    },
    {
      id: 'e2',
      username: 'entertainmentweekly',
      displayName: 'Entertainment Weekly',
      avatar: 'https://picsum.photos/seed/ew/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1563841930606-67e2bce48b78?w=800&h=600&fit=crop&auto=format',
      caption: 'Summer festival season is officially here 🎉 Our guide to every major lineup, set time, and the five must-see headliners of 2026.',
      likes: 72000,
      comments: 5300,
      shares: 21000,
      timeAgo: '6h',
      category: 'entertainment',
      tags: ['Festival', 'Music', 'Summer'],
    },
    {
      id: 'e3',
      username: 'variety',
      displayName: 'Variety',
      avatar: 'https://picsum.photos/seed/variety/100/100',
      verified: true,
      image: 'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=800&h=600&fit=crop&auto=format',
      caption: 'Exclusive: The box-office comeback nobody expected — independent cinema takes 3 of the top 5 spots in the biggest opening weekend of the year. 🎬',
      likes: 41000,
      comments: 2900,
      shares: 9200,
      timeAgo: '10h',
      category: 'entertainment',
      tags: ['Film', 'Cinema', 'BoxOffice'],
    },
  ],
};

export const MOCK_MESSAGES: Message[] = [
  {
    id: 'm1',
    username: 'sarah_designs',
    displayName: 'Sarah Chen',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    lastMessage: 'Did you see that Vogue post? The Milan looks were 🔥',
    timeAgo: '2m',
    unread: 3,
    online: true,
  },
  {
    id: 'm2',
    username: 'marcus_j',
    displayName: 'Marcus Johnson',
    avatar: 'https://picsum.photos/seed/marcus/100/100',
    lastMessage: 'Lakers game was insane last night, we need to talk',
    timeAgo: '1h',
    unread: 1,
    online: true,
  },
  {
    id: 'm3',
    username: 'techpodcast',
    displayName: 'Dev Spotlight',
    avatar: 'https://picsum.photos/seed/devspot/100/100',
    lastMessage: 'Check out this AI article, reminded me of our convo',
    timeAgo: '3h',
    unread: 0,
    online: false,
  },
  {
    id: 'm4',
    username: 'priya_travels',
    displayName: 'Priya Sharma',
    avatar: 'https://picsum.photos/seed/priya/100/100',
    lastMessage: 'You: haha yes exactly! Let me know when you\'re back',
    timeAgo: '1d',
    unread: 0,
    online: false,
  },
  {
    id: 'm5',
    username: 'coach_mike',
    displayName: 'Coach Mike',
    avatar: 'https://picsum.photos/seed/coachmike/100/100',
    lastMessage: 'Training session moved to 7am tomorrow 💪',
    timeAgo: '2d',
    unread: 0,
    online: false,
  },
];

export const MOCK_NOTIFICATIONS: AppNotification[] = [
  {
    id: 'notif1',
    type: 'like',
    username: 'sarah_designs',
    displayName: 'Sarah Chen',
    avatar: 'https://picsum.photos/seed/sarah/100/100',
    content: 'liked your photo.',
    timeAgo: '5m',
    read: false,
    postImage: 'https://images.unsplash.com/photo-1572251328450-19c5082bc582?w=100&h=100&fit=crop&auto=format',
  },
  {
    id: 'notif2',
    type: 'follow',
    username: 'techcrunch',
    displayName: 'TechCrunch',
    avatar: 'https://picsum.photos/seed/techcrunch/100/100',
    content: 'started following you.',
    timeAgo: '2h',
    read: false,
  },
  {
    id: 'notif3',
    type: 'comment',
    username: 'marcus_j',
    displayName: 'Marcus Johnson',
    avatar: 'https://picsum.photos/seed/marcus/100/100',
    content: 'commented: "That game was absolutely unreal! 🔥"',
    timeAgo: '3h',
    read: false,
    postImage: 'https://images.unsplash.com/photo-1628779238951-be2c9f2a59f4?w=100&h=100&fit=crop&auto=format',
  },
  {
    id: 'notif4',
    type: 'mention',
    username: 'highsnobiety',
    displayName: 'Highsnobiety',
    avatar: 'https://picsum.photos/seed/highsnobiety/100/100',
    content: 'mentioned you in a comment.',
    timeAgo: '5h',
    read: true,
  },
  {
    id: 'notif5',
    type: 'like',
    username: 'priya_travels',
    displayName: 'Priya Sharma',
    avatar: 'https://picsum.photos/seed/priya/100/100',
    content: 'and 241 others liked your post.',
    timeAgo: '8h',
    read: true,
    postImage: 'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=100&h=100&fit=crop&auto=format',
  },
];

export const WEEKLY_USAGE = [
  { day: 'Mon', minutes: 45 },
  { day: 'Tue', minutes: 72 },
  { day: 'Wed', minutes: 38 },
  { day: 'Thu', minutes: 61 },
  { day: 'Fri', minutes: 84 },
  { day: 'Sat', minutes: 110 },
  { day: 'Sun', minutes: 52 },
];

export const CATEGORY_USAGE = [
  { name: 'News', minutes: 18, color: '#fbbf24' },
  { name: 'Tech', minutes: 14, color: '#a78bfa' },
  { name: 'Sports', minutes: 11, color: '#34d399' },
  { name: 'Fashion', minutes: 6, color: '#f472b6' },
  { name: 'Entertainment', minutes: 3, color: '#fb923c' },
];
