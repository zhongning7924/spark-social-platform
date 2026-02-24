'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  Users,
  Search,
  Filter,
  MoreHorizontal,
  Edit3,
  Ban,
  CheckCircle2,
  ArrowLeft,
  Mail,
  Calendar,
  MapPin,
  Shield
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 模拟用户数据
const mockUsers = [
  {
    id: 'user_1',
    nickname: '小明',
    avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=200&h=200&fit=crop',
    email: 'xiaoming@example.com',
    phone: '138****8888',
    location: '北京',
    joinDate: '2024-01-15',
    status: 'active',
    role: 'user',
    posts: 23,
    followers: 156,
    following: 89
  },
  {
    id: 'user_2',
    nickname: '小红',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop',
    email: 'xiaohong@example.com',
    phone: '139****6666',
    location: '上海',
    joinDate: '2024-02-20',
    status: 'active',
    role: 'user',
    posts: 45,
    followers: 892,
    following: 234
  },
  {
    id: 'user_3',
    nickname: '阿杰',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop',
    email: 'ajie@example.com',
    phone: '137****9999',
    location: '深圳',
    joinDate: '2024-03-10',
    status: 'banned',
    role: 'user',
    posts: 12,
    followers: 45,
    following: 67
  },
  {
    id: 'user_4',
    nickname: '美食达人',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop',
    email: 'foodie@example.com',
    phone: '136****7777',
    location: '广州',
    joinDate: '2024-01-28',
    status: 'active',
    role: 'host',
    posts: 156,
    followers: 3456,
    following: 123
  },
  {
    id: 'user_5',
    nickname: '旅行家',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop',
    email: 'traveler@example.com',
    phone: '135****5555',
    location: '成都',
    joinDate: '2024-04-05',
    status: 'active',
    role: 'user',
    posts: 78,
    followers: 2341,
    following: 456
  }
]

export default function AdminUsersPage() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedStatus, setSelectedStatus] = React.useState<string>('all')
  const [selectedRole, setSelectedRole] = React.useState<string>('all')

  // 过滤用户
  const filteredUsers = mockUsers.filter(user => {
    const matchesSearch = user.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         user.phone.includes(searchQuery)
    const matchesStatus = selectedStatus === 'all' || user.status === selectedStatus
    const matchesRole = selectedRole === 'all' || user.role === selectedRole
    return matchesSearch && matchesStatus && matchesRole
  })

  // 统计数据
  const stats = {
    total: mockUsers.length,
    active: mockUsers.filter(u => u.status === 'active').length,
    banned: mockUsers.filter(u => u.status === 'banned').length,
    hosts: mockUsers.filter(u => u.role === 'host').length,
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 顶部导航 */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200/80">
        <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="gap-2">
                <ArrowLeft className="w-4 h-4" />
                返回
              </Button>
            </Link>
            <h1 className="text-xl font-bold text-gray-900">用户管理</h1>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="全部用户" value={stats.total} color="bg-gray-100" textColor="text-gray-600" />
          <StatCard label="活跃用户" value={stats.active} color="bg-emerald-50" textColor="text-emerald-600" />
          <StatCard label="已封禁" value={stats.banned} color="bg-red-50" textColor="text-red-600" />
          <StatCard label="主理人" value={stats.hosts} color="bg-purple-50" textColor="text-purple-600" />
        </div>

        {/* 筛选和搜索 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="搜索用户昵称、邮箱、手机号..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-0 rounded-xl"
              />
            </div>
            <div className="flex gap-2">
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20"
              >
                <option value="all">全部状态</option>
                <option value="active">正常</option>
                <option value="banned">已封禁</option>
              </select>
              <select 
                value={selectedRole}
                onChange={(e) => setSelectedRole(e.target.value)}
                className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20"
              >
                <option value="all">全部角色</option>
                <option value="user">普通用户</option>
                <option value="host">主理人</option>
              </select>
            </div>
          </div>
        </div>

        {/* 用户列表 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">用户列表</h3>
            <span className="text-sm text-gray-500">共 {filteredUsers.length} 位用户</span>
          </div>
          <div className="divide-y divide-gray-100">
            {filteredUsers.length > 0 ? (
              filteredUsers.map((user, index) => (
                <UserItem key={user.id} user={user} index={index} />
              ))
            ) : (
              <div className="px-6 py-12 text-center">
                <Users className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">暂无符合条件的用户</p>
              </div>
            )}
          </div>
        </div>
      </main>
    </div>
  )
}

// 统计卡片
function StatCard({ 
  label, 
  value, 
  color,
  textColor
}: { 
  label: string
  value: number
  color: string
  textColor: string
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/30"
    >
      <p className="text-sm text-gray-500 mb-2">{label}</p>
      <span className={cn("text-3xl font-bold", textColor)}>{value}</span>
    </motion.div>
  )
}

// 用户项
function UserItem({ user, index }: { user: typeof mockUsers[0]; index: number }) {
  const isActive = user.status === 'active'

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="px-6 py-4 hover:bg-gradient-to-r hover:from-spark-primary/5 hover:to-transparent transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <Avatar className="w-12 h-12 border-2 border-white shadow-md">
          <AvatarImage src={user.avatar} />
          <AvatarFallback>{user.nickname[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-gray-900 group-hover:text-spark-primary transition-colors">
              {user.nickname}
            </h4>
            {user.role === 'host' && (
              <Badge className="bg-purple-100 text-purple-700 border-0 text-xs">
                <Shield className="w-3 h-3 mr-1" />
                主理人
              </Badge>
            )}
            <Badge className={cn(
              "text-xs border-0",
              isActive ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
            )}>
              {isActive ? '正常' : '已封禁'}
            </Badge>
          </div>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Mail className="w-3 h-3" />
              {user.email}
            </span>
            <span className="flex items-center gap-1">
              <MapPin className="w-3 h-3" />
              {user.location}
            </span>
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(user.joinDate).toLocaleDateString('zh-CN')}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-4 text-sm text-gray-500">
          <div className="text-center">
            <span className="block font-medium text-gray-900">{user.posts}</span>
            <span className="text-xs">动态</span>
          </div>
          <div className="text-center">
            <span className="block font-medium text-gray-900">{user.followers}</span>
            <span className="text-xs">粉丝</span>
          </div>
          <div className="flex items-center gap-2">
            <Button size="sm" variant="ghost" className="rounded-full">
              <Edit3 className="w-4 h-4" />
            </Button>
            <Button 
              size="sm" 
              variant="ghost" 
              className={cn(
                "rounded-full",
                isActive ? "text-red-600 hover:text-red-700 hover:bg-red-50" : "text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50"
              )}
            >
              {isActive ? <Ban className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
