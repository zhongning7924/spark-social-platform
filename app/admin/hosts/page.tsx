'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  Crown,
  Search,
  Plus,
  Filter,
  MoreHorizontal,
  Edit3,
  Star,
  CheckCircle2,
  XCircle,
  ArrowLeft,
  Mail,
  Phone,
  Calendar
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { hosts, type Host } from '@/lib/data/activity-data'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 等级配置
const levelConfig: Record<string, { label: string; color: string; bgColor: string }> = {
  'S': { label: 'S级', color: 'text-purple-600', bgColor: 'bg-purple-50' },
  'A': { label: 'A级', color: 'text-blue-600', bgColor: 'bg-blue-50' },
  'B': { label: 'B级', color: 'text-emerald-600', bgColor: 'bg-emerald-50' },
  'C': { label: 'C级', color: 'text-gray-600', bgColor: 'bg-gray-100' },
}

export default function AdminHostsPage() {
  const [searchQuery, setSearchQuery] = React.useState('')
  const [selectedLevel, setSelectedLevel] = React.useState<string>('all')

  // 过滤主理人
  const filteredHosts = hosts.filter(host => {
    const matchesSearch = host.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         host.intro.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLevel = selectedLevel === 'all' || host.level === selectedLevel
    return matchesSearch && matchesLevel
  })

  // 统计数据
  const stats = {
    total: hosts.length,
    sLevel: hosts.filter(h => h.level === 'S').length,
    aLevel: hosts.filter(h => h.level === 'A').length,
    pending: hosts.filter(h => h.level === 'C').length,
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
            <h1 className="text-xl font-bold text-gray-900">主理人管理</h1>
          </div>
          <div className="flex items-center gap-3">
            <Button size="sm" className="gap-2 bg-gradient-to-r from-spark-primary to-spark-accent hover:opacity-90">
              <Plus className="w-4 h-4" />
              邀请主理人
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard label="全部主理人" value={stats.total} color="bg-gray-100" textColor="text-gray-600" />
          <StatCard label="S级主理人" value={stats.sLevel} color="bg-purple-50" textColor="text-purple-600" />
          <StatCard label="A级主理人" value={stats.aLevel} color="bg-blue-50" textColor="text-blue-600" />
          <StatCard label="待审核" value={stats.pending} color="bg-amber-50" textColor="text-amber-600" />
        </div>

        {/* 筛选和搜索 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-4 mb-6">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="搜索主理人名称、简介..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-50 border-0 rounded-xl"
              />
            </div>
            <div className="flex gap-2">
              <select 
                value={selectedLevel}
                onChange={(e) => setSelectedLevel(e.target.value)}
                className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20"
              >
                <option value="all">全部等级</option>
                <option value="S">S级</option>
                <option value="A">A级</option>
                <option value="B">B级</option>
                <option value="C">C级（待审核）</option>
              </select>
            </div>
          </div>
        </div>

        {/* 主理人列表 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredHosts.length > 0 ? (
            filteredHosts.map((host, index) => (
              <HostCard key={host.id} host={host} index={index} />
            ))
          ) : (
            <div className="col-span-full py-12 text-center bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80">
              <Crown className="w-12 h-12 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">暂无符合条件的主理人</p>
            </div>
          )}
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

// 主理人卡片
function HostCard({ host, index }: { host: Host; index: number }) {
  const level = levelConfig[host.level]

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6 hover:shadow-xl hover:shadow-spark-primary/10 transition-all duration-300 group"
    >
      <div className="flex items-start justify-between mb-4">
        <Avatar className="w-16 h-16 border-2 border-white shadow-lg">
          <AvatarImage src={host.avatar} />
          <AvatarFallback>{host.nickname[0]}</AvatarFallback>
        </Avatar>
        <Badge className={cn(level.bgColor, level.color, "border-0")}>
          {level.label}
        </Badge>
      </div>

      <h3 className="font-semibold text-gray-900 mb-1 group-hover:text-spark-primary transition-colors">
        {host.nickname}
      </h3>
      <p className="text-sm text-gray-500 mb-4 line-clamp-2">{host.intro}</p>

      <div className="grid grid-cols-3 gap-2 mb-4 text-center">
        <div className="bg-gray-50 rounded-lg p-2">
          <div className="flex items-center justify-center gap-1 text-amber-500 mb-1">
            <Star className="w-3 h-3 fill-current" />
            <span className="text-sm font-medium">{host.score}</span>
          </div>
          <span className="text-xs text-gray-400">评分</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <span className="text-sm font-medium text-gray-900">{host.eventCount}</span>
          <span className="text-xs text-gray-400 block">活动</span>
        </div>
        <div className="bg-gray-50 rounded-lg p-2">
          <span className="text-sm font-medium text-gray-900">{host.followers}</span>
          <span className="text-xs text-gray-400 block">粉丝</span>
        </div>
      </div>

      <div className="flex gap-2">
        <Button size="sm" variant="outline" className="flex-1 rounded-full text-sm">
          <Edit3 className="w-3 h-3 mr-1" />
          编辑
        </Button>
        {host.level === 'C' ? (
          <>
            <Button size="sm" variant="outline" className="flex-1 rounded-full text-emerald-600 border-emerald-200 hover:bg-emerald-50 text-sm">
              <CheckCircle2 className="w-3 h-3 mr-1" />
              通过
            </Button>
            <Button size="sm" variant="outline" className="flex-1 rounded-full text-red-600 border-red-200 hover:bg-red-50 text-sm">
              <XCircle className="w-3 h-3 mr-1" />
              拒绝
            </Button>
          </>
        ) : (
          <Button size="sm" variant="outline" className="flex-1 rounded-full text-sm">
            查看详情
          </Button>
        )}
      </div>
    </motion.div>
  )
}
