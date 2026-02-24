// Spark 社交平台数据模型

// 用户类型
export interface User {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  location: string;
  interests: string[];
  followers: number;
  following: number;
  posts: number;
  isVerified: boolean;
  joinedAt: string;
  socialLinks?: {
    weibo?: string;
    wechat?: string;
    instagram?: string;
  };
}

// 动态/帖子类型
export interface Post {
  id: string;
  author: User;
  content: string;
  images?: string[];
  video?: string;
  likes: number;
  comments: number;
  shares: number;
  createdAt: string;
  isLiked: boolean;
  isSaved: boolean;
  tags: string[];
  location?: string;
}

// 评论类型
export interface Comment {
  id: string;
  author: User;
  content: string;
  likes: number;
  replies: number;
  createdAt: string;
  isLiked: boolean;
}

// 兴趣圈子类型
export interface Circle {
  id: string;
  name: string;
  description: string;
  coverImage: string;
  avatar: string;
  memberCount: number;
  postCount: number;
  tags: string[];
  isJoined: boolean;
  isOfficial: boolean;
  createdAt: string;
  admins: User[];
}

// 活动类型（扩展）
export interface Activity {
  id: string;
  title: string;
  description: string;
  coverImage: string;
  startTime: string;
  endTime: string;
  location: string;
  organizer: User;
  participants: User[];
  maxParticipants: number;
  price: number;
  tags: string[];
  likes: number;
  comments: number;
  isLiked: boolean;
  isJoined: boolean;
  status: "upcoming" | "ongoing" | "ended";
}

// 消息类型
export interface Message {
  id: string;
  sender: User;
  receiver: User;
  content: string;
  type: "text" | "image" | "voice";
  createdAt: string;
  isRead: boolean;
}

// 通知类型
export interface Notification {
  id: string;
  type: "like" | "comment" | "follow" | "mention" | "system";
  sender: User;
  content: string;
  targetId?: string;
  createdAt: string;
  isRead: boolean;
}

// 模拟用户数据
export const mockUsers: User[] = [
  {
    id: "1",
    name: "小明",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=xiaoming",
    bio: "热爱摄影和旅行，用镜头记录生活的美好瞬间",
    location: "北京",
    interests: ["摄影", "旅行", "美食", "音乐"],
    followers: 1234,
    following: 567,
    posts: 89,
    isVerified: true,
    joinedAt: "2024-01-15",
  },
  {
    id: "2",
    name: "小红",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=xiaohong",
    bio: "美食博主 | 探索城市中的美味角落",
    location: "上海",
    interests: ["美食", "探店", "烘焙", "咖啡"],
    followers: 3456,
    following: 234,
    posts: 156,
    isVerified: true,
    joinedAt: "2024-02-20",
  },
  {
    id: "3",
    name: "阿杰",
    avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=ajie",
    bio: "户外运动爱好者 | 每周一山计划",
    location: "深圳",
    interests: ["徒步", "登山", "露营", "摄影"],
    followers: 890,
    following: 445,
    posts: 67,
    isVerified: false,
    joinedAt: "2024-03-10",
  },
];

// 模拟动态数据
export const mockPosts: Post[] = [
  {
    id: "1",
    author: mockUsers[0],
    content: "今天去了故宫，秋天的景色真的太美了！🍂 每一个角落都是一幅画，忍不住拍了好多照片。大家有机会一定要来看看！",
    images: [
      "https://images.unsplash.com/photo-1508804185872-d7badad00f7d?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1547981609-4b6bfe67ca0b?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1599571234909-29ed5d1321d6?w=800&h=600&fit=crop",
    ],
    likes: 234,
    comments: 45,
    shares: 12,
    createdAt: "2024-12-20T10:30:00Z",
    isLiked: false,
    isSaved: false,
    tags: ["摄影", "旅行", "故宫", "秋天"],
    location: "北京·故宫博物院",
  },
  {
    id: "2",
    author: mockUsers[1],
    content: "发现了一家超棒的咖啡店！☕️ 这家的手冲咖啡真的绝了，环境也很适合工作学习。推荐给大家～",
    images: [
      "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&h=600&fit=crop",
    ],
    likes: 567,
    comments: 89,
    shares: 34,
    createdAt: "2024-12-19T15:20:00Z",
    isLiked: true,
    isSaved: true,
    tags: ["美食", "咖啡", "探店", "生活方式"],
    location: "上海·静安区",
  },
  {
    id: "3",
    author: mockUsers[2],
    content: "周末徒步记录 🥾 这次走了15公里，虽然很累但是看到山顶的景色一切都值了！下次有谁想一起吗？",
    images: [
      "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop",
      "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=800&h=600&fit=crop",
    ],
    likes: 189,
    comments: 67,
    shares: 23,
    createdAt: "2024-12-18T08:15:00Z",
    isLiked: false,
    isSaved: false,
    tags: ["徒步", "户外", "运动", "周末"],
    location: "深圳·梧桐山",
  },
];

// 模拟圈子数据
export const mockCircles: Circle[] = [
  {
    id: "1",
    name: "摄影爱好者",
    description: "分享摄影作品，交流拍摄技巧，发现生活中的美",
    coverImage: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=400&fit=crop",
    avatar: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=200&h=200&fit=crop",
    memberCount: 12580,
    postCount: 3456,
    tags: ["摄影", "相机", "后期", "风光", "人像"],
    isJoined: true,
    isOfficial: true,
    createdAt: "2024-01-01",
    admins: [mockUsers[0]],
  },
  {
    id: "2",
    name: "美食探店",
    description: "发现城市美食，分享探店体验，一起做个快乐的吃货",
    coverImage: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=400&fit=crop",
    avatar: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=200&h=200&fit=crop",
    memberCount: 8920,
    postCount: 5678,
    tags: ["美食", "探店", "餐厅", "小吃", "烘焙"],
    isJoined: false,
    isOfficial: true,
    createdAt: "2024-02-15",
    admins: [mockUsers[1]],
  },
  {
    id: "3",
    name: "户外徒步",
    description: "每周一山，用脚步丈量世界，享受大自然的馈赠",
    coverImage: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=400&fit=crop",
    avatar: "https://images.unsplash.com/photo-1501555088652-021faa106b9b?w=200&h=200&fit=crop",
    memberCount: 5670,
    postCount: 2345,
    tags: ["徒步", "登山", "露营", "自然", "运动"],
    isJoined: true,
    isOfficial: false,
    createdAt: "2024-03-01",
    admins: [mockUsers[2]],
  },
  {
    id: "4",
    name: "音乐分享",
    description: "分享好音乐，发现新声音，用音乐连接彼此",
    coverImage: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=800&h=400&fit=crop",
    avatar: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=200&h=200&fit=crop",
    memberCount: 15670,
    postCount: 8901,
    tags: ["音乐", "歌曲", "乐队", "演唱会", "乐器"],
    isJoined: false,
    isOfficial: true,
    createdAt: "2024-01-20",
    admins: [],
  },
  {
    id: "5",
    name: "读书分享",
    description: "分享读书心得，推荐好书，一起构建精神家园",
    coverImage: "https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=800&h=400&fit=crop",
    avatar: "https://images.unsplash.com/photo-1512820790803-83ca734da794?w=200&h=200&fit=crop",
    memberCount: 9230,
    postCount: 4567,
    tags: ["读书", "文学", "小说", "学习", "成长"],
    isJoined: false,
    isOfficial: false,
    createdAt: "2024-02-28",
    admins: [],
  },
];

// 模拟活动数据
export const mockActivities: Activity[] = [
  {
    id: "1",
    title: "周末摄影外拍活动",
    description: "一起探索城市角落，用镜头记录美好瞬间。适合所有摄影爱好者参加！",
    coverImage: "https://images.unsplash.com/photo-1452587925148-ce544e77e70d?w=800&h=500&fit=crop",
    startTime: "2024-12-28T09:00:00Z",
    endTime: "2024-12-28T17:00:00Z",
    location: "北京·798艺术区",
    organizer: mockUsers[0],
    participants: [mockUsers[1], mockUsers[2]],
    maxParticipants: 20,
    price: 0,
    tags: ["摄影", "外拍", "艺术", "社交"],
    likes: 156,
    comments: 34,
    isLiked: false,
    isJoined: false,
    status: "upcoming",
  },
  {
    id: "2",
    title: "咖啡品鉴会",
    description: "专业咖啡师带你品鉴世界各地的精品咖啡，学习手冲技巧",
    coverImage: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=500&fit=crop",
    startTime: "2024-12-25T14:00:00Z",
    endTime: "2024-12-25T16:00:00Z",
    location: "上海·静安区",
    organizer: mockUsers[1],
    participants: [mockUsers[0]],
    maxParticipants: 15,
    price: 128,
    tags: ["咖啡", "品鉴", "美食", "学习"],
    likes: 234,
    comments: 56,
    isLiked: true,
    isJoined: true,
    status: "upcoming",
  },
  {
    id: "3",
    title: "跨年徒步挑战",
    description: "用一场徒步告别2024，迎接2025！全程约20公里，适合有一定徒步经验的朋友",
    coverImage: "https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=500&fit=crop",
    startTime: "2024-12-31T06:00:00Z",
    endTime: "2024-12-31T18:00:00Z",
    location: "深圳·梧桐山",
    organizer: mockUsers[2],
    participants: [],
    maxParticipants: 30,
    price: 50,
    tags: ["徒步", "跨年", "户外", "挑战"],
    likes: 89,
    comments: 23,
    isLiked: false,
    isJoined: false,
    status: "upcoming",
  },
];

// 模拟评论数据
export const mockComments: Comment[] = [
  {
    id: "1",
    author: mockUsers[1],
    content: "拍得太美了！请问用的是什么相机呀？",
    likes: 23,
    replies: 3,
    createdAt: "2024-12-20T11:00:00Z",
    isLiked: false,
  },
  {
    id: "2",
    author: mockUsers[2],
    content: "故宫的秋天确实很美，我也去过！",
    likes: 15,
    replies: 1,
    createdAt: "2024-12-20T12:30:00Z",
    isLiked: true,
  },
];

// 兴趣标签
export const interestTags = [
  "摄影", "旅行", "美食", "音乐", "电影", "读书", "运动", "户外",
  "艺术", "设计", "科技", "游戏", "宠物", "时尚", "美妆", "手工",
  "咖啡", "烘焙", "瑜伽", "舞蹈", "绘画", "写作", "编程", "投资",
];
