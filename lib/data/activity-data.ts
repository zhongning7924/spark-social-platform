// 活动分类类型
export type ActivityCategory =
  | 'outdoor'
  | 'boardgame'
  | 'sports'
  | 'art'
  | 'food'
  | 'travel'
  | 'party'
  | 'workshop'

// 活动状态
export type ActivityStatus = 'open' | 'closed' | 'completed'

// 活动数据类型
export interface Activity {
  id: string
  title: string
  description: string
  category: ActivityCategory
  city: string
  district: string
  address: string
  coverImage: string
  price: number
  originalPrice?: number
  maxMembers: number
  currentMembers: number
  hostId: string
  startTime: string
  endTime: string
  tags: string[]
  isTop: boolean
  status: ActivityStatus
}

// 主理人数据类型
export interface Host {
  id: string
  nickname: string
  avatar: string
  intro: string
  level: 'S' | 'A' | 'B' | 'C'
  score: number
  eventCount: number
  followers: number
}

// 分类标签映射
export const categoryLabels: Record<ActivityCategory, string> = {
  outdoor: '户外活动',
  boardgame: '桌游派对',
  sports: '运动健身',
  art: '文艺创作',
  food: '美食体验',
  travel: '旅行探索',
  party: '聚会交友',
  workshop: '学习工坊',
}

// 分类颜色映射
export const categoryColors: Record<ActivityCategory, string> = {
  outdoor: 'bg-green-500',
  boardgame: 'bg-purple-500',
  sports: 'bg-orange-500',
  art: 'bg-pink-500',
  food: 'bg-yellow-500',
  travel: 'bg-blue-500',
  party: 'bg-red-500',
  workshop: 'bg-indigo-500',
}

// Banner 数据
export const banners = [
  {
    id: 1,
    title: '发现身边的精彩活动',
    subtitle: '与志同道合的朋友一起探索世界',
    image: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=1600&h=600&fit=crop',
  },
  {
    id: 2,
    title: '成为活动主理人',
    subtitle: '分享你的热爱，连接更多人',
    image: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?w=1600&h=600&fit=crop',
  },
  {
    id: 3,
    title: '周末去哪儿？',
    subtitle: '精选活动等你来参与',
    image: 'https://images.unsplash.com/photo-1501281668745-f7f57925c3b4?w=1600&h=600&fit=crop',
  },
]

// 主理人数据
export const hosts: Host[] = [
  {
    id: 'host_1',
    nickname: '旅行达人小王',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    intro: '十年旅行经验，带你发现世界之美',
    level: 'A',
    score: 4.9,
    eventCount: 120,
    followers: 2340,
  },
  {
    id: 'host_2',
    nickname: '桌游爱好者',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    intro: '策略游戏专家，享受思考的乐趣',
    level: 'A',
    score: 4.8,
    eventCount: 85,
    followers: 1890,
  },
  {
    id: 'host_3',
    nickname: '美食探索者',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    intro: '寻找城市中的美食，分享味蕾体验',
    level: 'B',
    score: 4.7,
    eventCount: 56,
    followers: 1200,
  },
  {
    id: 'host_4',
    nickname: '户外领队',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    intro: '专业户外领队，安全可靠',
    level: 'S',
    score: 5.0,
    eventCount: 200,
    followers: 3500,
  },
  {
    id: 'host_5',
    nickname: '新手主理人',
    avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=200&h=200&fit=crop',
    intro: '初次尝试，希望能带给大家好的体验',
    level: 'C',
    score: 4.5,
    eventCount: 3,
    followers: 45,
  },
]

// 根据ID获取主理人
export function getHostById(id: string): Host | undefined {
  return hosts.find(host => host.id === id)
}

// 活动数据
export const activities: Activity[] = [
  {
    id: '1',
    title: '西湖晨间徒步，感受城市绿肺',
    description: '早上7点集合，沿着西湖边徒步10公里，欣赏湖光山色，呼吸新鲜空气。适合所有徒步爱好者，新手友好。',
    category: 'outdoor',
    city: '杭州',
    district: '西湖区',
    address: '西湖音乐喷泉广场集合',
    coverImage: 'https://images.unsplash.com/photo-1551632811-561732d1e306?w=800&h=600&fit=crop',
    price: 29,
    originalPrice: 49,
    maxMembers: 20,
    currentMembers: 18,
    hostId: 'host_4',
    startTime: '2025-03-15T07:00:00',
    endTime: '2025-03-15T10:00:00',
    tags: ['徒步', '西湖', '晨练', '新手友好'],
    isTop: true,
    status: 'open',
  },
  {
    id: '2',
    title: '狼人杀之夜，谁是真正的预言家？',
    description: '经典狼人杀游戏，12人局，由经验丰富的法官主持。无论你是老手还是新手，都能享受到游戏的乐趣。',
    category: 'boardgame',
    city: '杭州',
    district: '滨江区',
    address: '滨江区星光大道桌游吧',
    coverImage: 'https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?w=800&h=600&fit=crop',
    price: 39,
    maxMembers: 12,
    currentMembers: 8,
    hostId: 'host_2',
    startTime: '2025-03-16T19:00:00',
    endTime: '2025-03-16T22:00:00',
    tags: ['狼人杀', '桌游', '聚会', '社交'],
    isTop: true,
    status: 'open',
  },
  {
    id: '3',
    title: '手冲咖啡体验课',
    description: '学习手冲咖啡的基本技巧，了解不同咖啡豆的风味特点。包含咖啡豆和器材使用，可带走自己冲的咖啡。',
    category: 'workshop',
    city: '杭州',
    district: '上城区',
    address: '上城区南山路咖啡馆',
    coverImage: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&h=600&fit=crop',
    price: 128,
    maxMembers: 8,
    currentMembers: 6,
    hostId: 'host_3',
    startTime: '2025-03-17T14:00:00',
    endTime: '2025-03-17T16:00:00',
    tags: ['咖啡', '手冲', '学习', '体验'],
    isTop: false,
    status: 'open',
  },
  {
    id: '4',
    title: '城市骑行探索',
    description: '骑行游览城市美景，全程30公里，途径多个景点。提供自行车租赁，自带装备享8折优惠。',
    category: 'sports',
    city: '杭州',
    district: '西湖区',
    address: '西湖文化广场集合',
    coverImage: 'https://images.unsplash.com/photo-1507035895480-2b3156c31fc8?w=800&h=600&fit=crop',
    price: 59,
    maxMembers: 15,
    currentMembers: 12,
    hostId: 'host_4',
    startTime: '2025-03-18T08:00:00',
    endTime: '2025-03-18T12:00:00',
    tags: ['骑行', '运动', '城市探索', '健身'],
    isTop: false,
    status: 'open',
  },
  {
    id: '5',
    title: '周末读书会：《百年孤独》',
    description: '一起阅读马尔克斯的经典之作，分享阅读感受，探讨人生哲理。适合喜欢深度交流的朋友。',
    category: 'art',
    city: '杭州',
    district: '拱墅区',
    address: '拱墅区大关路书店',
    coverImage: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&h=600&fit=crop',
    price: 0,
    maxMembers: 10,
    currentMembers: 5,
    hostId: 'host_1',
    startTime: '2025-03-19T14:30:00',
    endTime: '2025-03-19T17:00:00',
    tags: ['读书', '文学', '交流', '免费'],
    isTop: true,
    status: 'open',
  },
  {
    id: '6',
    title: '日式料理制作体验',
    description: '学习制作寿司、天妇罗等经典日式料理，专业厨师指导。食材全包，可带走作品。',
    category: 'food',
    city: '杭州',
    district: '江干区',
    address: '江干区庆春路料理学校',
    coverImage: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&h=600&fit=crop',
    price: 188,
    originalPrice: 258,
    maxMembers: 8,
    currentMembers: 7,
    hostId: 'host_3',
    startTime: '2025-03-20T11:00:00',
    endTime: '2025-03-20T14:00:00',
    tags: ['料理', '日式', '体验', '美食'],
    isTop: false,
    status: 'open',
  },
  {
    id: '7',
    title: '密室逃脱挑战',
    description: '沉浸式剧情密室逃脱，烧脑解谜，团队协作。本主题为恐怖风格，胆小慎入。',
    category: 'party',
    city: '杭州',
    district: '西湖区',
    address: '西湖区密室逃脱店',
    coverImage: 'https://images.unsplash.com/photo-1626379953822-baec19c3accd?w=800&h=600&fit=crop',
    price: 88,
    maxMembers: 6,
    currentMembers: 4,
    hostId: 'host_2',
    startTime: '2025-03-21T15:00:00',
    endTime: '2025-03-21T17:00:00',
    tags: ['密室逃脱', '解谜', '团队', '挑战'],
    isTop: false,
    status: 'open',
  },
  {
    id: '8',
    title: '周末短途徒步：九溪十八涧',
    description: '经典徒步路线，穿越茶园、溪流、竹林，全程约8公里，难度适中，风景优美。',
    category: 'travel',
    city: '杭州',
    district: '西湖区',
    address: '九溪公交站集合',
    coverImage: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop',
    price: 45,
    maxMembers: 25,
    currentMembers: 20,
    hostId: 'host_4',
    startTime: '2025-03-22T07:30:00',
    endTime: '2025-03-22T12:00:00',
    tags: ['徒步', '九溪', '自然', '风景'],
    isTop: false,
    status: 'open',
  },
  {
    id: '9',
    title: '陶艺制作工坊',
    description: '体验陶艺制作的乐趣，制作属于你自己的陶器。包含烧制费用，成品可邮寄。',
    category: 'art',
    city: '杭州',
    district: '余杭区',
    address: '余杭区良渚陶艺馆',
    coverImage: 'https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=800&h=600&fit=crop',
    price: 168,
    maxMembers: 6,
    currentMembers: 3,
    hostId: 'host_3',
    startTime: '2025-03-23T10:00:00',
    endTime: '2025-03-23T13:00:00',
    tags: ['陶艺', '手工', '创作', '体验'],
    isTop: false,
    status: 'open',
  },
  {
    id: '10',
    title: '羽毛球友谊赛',
    description: '羽毛球爱好者聚集，双打友谊赛。提供场地和球拍，自备球拍也可。水平不限。',
    category: 'sports',
    city: '杭州',
    district: '萧山区',
    address: '萧山区羽毛球馆',
    coverImage: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=800&h=600&fit=crop',
    price: 35,
    maxMembers: 12,
    currentMembers: 10,
    hostId: 'host_2',
    startTime: '2025-03-24T18:00:00',
    endTime: '2025-03-24T20:30:00',
    tags: ['羽毛球', '运动', '双打', '友谊赛'],
    isTop: false,
    status: 'open',
  },
]

// 用户数据类型
export interface User {
  id: string
  nickname: string
  avatar: string
  gender: 'male' | 'female'
  age: number
  city: string
  bio: string
  isHost: boolean
}

// 评论数据类型
export interface Comment {
  id: string
  activityId: string
  userId: string
  user: User
  content: string
  createdAt: string
  isHost: boolean
}

// 评论数据
export const comments: Comment[] = [
  {
    id: 'comment_1',
    activityId: '1',
    userId: 'user_1',
    user: {
      id: 'user_1',
      nickname: '户外爱好者',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
      gender: 'male',
      age: 28,
      city: '杭州',
      bio: '喜欢徒步和摄影',
      isHost: false
    },
    content: '西湖徒步是个不错的选择，早上空气好，人也少。',
    createdAt: '2025-03-10T10:00:00',
    isHost: false
  },
  {
    id: 'comment_2',
    activityId: '1',
    userId: 'host_4',
    user: {
      id: 'host_4',
      nickname: '户外领队',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      gender: 'male',
      age: 35,
      city: '杭州',
      bio: '专业户外领队，安全可靠',
      isHost: true
    },
    content: '这次路线我精心设计过，会带大家走一些人少景美的地方。',
    createdAt: '2025-03-10T11:00:00',
    isHost: true
  },
  {
    id: 'comment_3',
    activityId: '2',
    userId: 'user_2',
    user: {
      id: 'user_2',
      nickname: '桌游迷',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      gender: 'female',
      age: 25,
      city: '杭州',
      bio: '周末喜欢玩桌游',
      isHost: false
    },
    content: '狼人杀我最喜欢玩预言家，有一起的吗？',
    createdAt: '2025-03-11T15:00:00',
    isHost: false
  }
]

// 根据ID获取活动
export function getActivityById(id: string): Activity | undefined {
  return activities.find(activity => activity.id === id)
}

// 根据活动ID获取评论
export function getCommentsByActivityId(activityId: string): Comment[] {
  return comments.filter(comment => comment.activityId === activityId)
}

// 扩展活动数据，添加额外字段
export function enhanceActivity(activity: Activity): Activity & {
  maleCount: number
  femaleCount: number
  deadline: string
} {
  return {
    ...activity,
    maleCount: Math.floor(activity.currentMembers * 0.6),
    femaleCount: Math.ceil(activity.currentMembers * 0.4),
    deadline: new Date(new Date(activity.startTime).getTime() - 24 * 60 * 60 * 1000).toISOString()
  }
}
