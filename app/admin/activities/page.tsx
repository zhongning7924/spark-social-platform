'use client'

import * as React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { 
  Calendar,
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Edit3,
  Trash2,
  Eye,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowLeft,
  ChevronDown,
  Download
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { activities, hosts, type Activity, type ActivityStatus } from '@/lib/data/activity-data'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 格式化数字
function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

// 状态配置
const statusConfig: Record<ActivityStatus, { label: string; color: string; bgColor: string }> = {
  open: { label: '报名中', color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
  closed: { label: '已截止', color: 'text-gray-600', bgColor: 'bg-gray-100' },
  completed: { label: '已结束', color: 'text-blue-600', bgColor: 'bg-blue-50' },
}

export default function AdminActivitiesPage() {
  const router = useRouter()
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedStatus, setSelectedStatus] = React.useState<ActivityStatus | 'all'>('all')
  const [selectedCategory, setSelectedCategory] = React.useState<string>('all')

  // 过滤活动
  const filteredActivities = activities.filter(activity => {
    const matchesSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.city.includes(searchQuery)
    const matchesStatus = selectedStatus === 'all' || activity.status === selectedStatus
    const matchesCategory = selectedCategory === 'all' || activity.category === selectedCategory
    return matchesSearch && matchesStatus && matchesCategory
  })

  // 统计数据
  const stats = {
    total: activities.length,
    open: activities.filter(a => a.status === 'open').length,
    closed: activities.filter(a => a.status === 'closed').length,
    completed: activities.filter(a => a.status === 'completed').length,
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
            <h1 className="text-xl font-bold text-gray-900">活动管理</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              导出数据
            </Button>
            <Button size="sm" className="gap-2 bg-gradient-to-r from-spark-primary to-spark-accent hover:opacity-90">
              <Plus className="w-4 h-4" />
              新建活动
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="全部活动" value={stats.total} color="bg-gray-100" textColor="text-gray-600" />
          <StatCard label="报名中" value={stats.open} color="bg-emerald-50" textColor="text-emerald-600" />
          <StatCard label="已截止" value={stats.closed} color="bg-gray-100" textColor="text-gray-600" />
          <StatCard label="已结束" value={stats.completed} color="bg-blue-50" textColor="text-blue-600" />
        </div>

        {/* 筛选和搜索 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="搜索活动名称、城市..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-0 rounded-xl"
              />
            </div>
            <div className="flex gap-2">
              <select 
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as ActivityStatus | 'all')}
                className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20"
              >
                <option value="all">全部状态</option>
                <option value="open">报名中</option>
                <option value="closed">已截止</option>
                <option value="completed">已结束</option>
              </select>
              <select 
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20"
              >
                <option value="all">全部分类</option>
                <option value="outdoor">户外活动</option>
                <option value="boardgame">桌游派对</option>
                <option value="sports">运动健身</option>
                <option value="art">文艺创作</option>
                <option value="food">美食体验</option>
              </select>
            </div>
          </div>
        </div>

        {/* 活动列表 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 overflow-hidden">
          <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
            <h3 className="font-semibold text-gray-900">活动列表</h3>
            <span className="text-sm text-gray-500">共 {filteredActivities.length} 个活动</span>
          </div>
          <div className="divide-y divide-gray-100">
            {filteredActivities.length > 0 ? (
              filteredActivities.map((activity, index) => (
                <ActivityItem 
                  key={activity.id} 
                  activity={activity} 
                  index={index}
                  onView={() => router.push(`/activities/${activity.id}`)}
                />
              ))
            ) : (
              <div className="px-6 py-12 text-center">
                <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500">暂无符合条件的活动</p>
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

// 活动项
function ActivityItem({ 
  activity, 
  index,
  onView
}: { 
  activity: Activity
  index: number
  onView: () => void
}) {
  const host = hosts.find(h => h.id === activity.hostId)
  const status = statusConfig[activity.status]

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="px-6 py-4 hover:bg-gradient-to-r hover:from-spark-primary/5 hover:to-transparent transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 shadow-md">
          <img src={activity.coverImage} alt={activity.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <h4 className="font-medium text-gray-900 truncate group-hover:text-spark-primary transition-colors">
              {activity.title}
            </h4>
            {activity.isTop && (
              <Badge className="bg-amber-100 text-amber-700 border-0 text-xs">置顶</Badge>
            )}
          </div>
          <p className="text-sm text-gray-500 mb-2">{activity.city} · {activity.price}元/人 · 限{activity.maxMembers}人</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {new Date(activity.startTime).toLocaleDateString('zh-CN')}
            </span>
            <span className={cn("px-2 py-0.5 rounded-full", status.bgColor, status.color)}>
              {status.label}
            </span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" className="rounded-full" onClick={onView}>
            <Eye className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" className="rounded-full text-blue-600 hover:text-blue-700 hover:bg-blue-50">
            <Edit3 className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" className="rounded-full text-red-600 hover:text-red-700 hover:bg-red-50">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
