'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  BarChart3,
  TrendingUp,
  Users,
  Calendar,
  ArrowLeft,
  Download,
  Calendar as CalendarIcon,
  ChevronDown
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 模拟图表数据
const dailyStats = [
  { date: '12/14', users: 120, activities: 8, revenue: 3200 },
  { date: '12/15', users: 145, activities: 12, revenue: 4800 },
  { date: '12/16', users: 138, activities: 10, revenue: 4100 },
  { date: '12/17', users: 162, activities: 15, revenue: 5600 },
  { date: '12/18', users: 178, activities: 18, revenue: 6200 },
  { date: '12/19', users: 195, activities: 22, revenue: 7800 },
  { date: '12/20', users: 210, activities: 25, revenue: 8900 },
]

const categoryStats = [
  { name: '户外活动', count: 89, percent: 35, color: 'bg-emerald-500' },
  { name: '桌游派对', count: 67, percent: 26, color: 'bg-purple-500' },
  { name: '美食体验', count: 54, percent: 21, color: 'bg-yellow-500' },
  { name: '文艺创作', count: 32, percent: 12, color: 'bg-pink-500' },
  { name: '运动健身', count: 16, percent: 6, color: 'bg-orange-500' },
]

const userGrowth = [
  { month: '7月', newUsers: 1200, activeUsers: 5600 },
  { month: '8月', newUsers: 1450, activeUsers: 6200 },
  { month: '9月', newUsers: 1800, activeUsers: 7100 },
  { month: '10月', newUsers: 2100, activeUsers: 8200 },
  { month: '11月', newUsers: 2400, activeUsers: 9500 },
  { month: '12月', newUsers: 2800, activeUsers: 11200 },
]

export default function AdminAnalyticsPage() {
  const [timeRange, setTimeRange] = React.useState('7d')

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
            <h1 className="text-xl font-bold text-gray-900">数据统计</h1>
          </div>
          <div className="flex items-center gap-3">
            <select 
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20"
            >
              <option value="7d">近7天</option>
              <option value="30d">近30天</option>
              <option value="90d">近90天</option>
            </select>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="w-4 h-4" />
              导出报表
            </Button>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* 核心指标 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            label="总用户数" 
            value="12,580" 
            change="+15.3%"
            trend="up"
            color="bg-blue-50"
            textColor="text-blue-600"
            icon={<Users className="w-5 h-5" />}
          />
          <StatCard 
            label="活动总数" 
            value="342" 
            change="+8.7%"
            trend="up"
            color="bg-emerald-50"
            textColor="text-emerald-600"
            icon={<Calendar className="w-5 h-5" />}
          />
          <StatCard 
            label="总收入" 
            value="¥128,650" 
            change="+23.5%"
            trend="up"
            color="bg-rose-50"
            textColor="text-rose-600"
            icon={<TrendingUp className="w-5 h-5" />}
          />
          <StatCard 
            label="日活跃用户" 
            value="3,420" 
            change="+12.1%"
            trend="up"
            color="bg-purple-50"
            textColor="text-purple-600"
            icon={<BarChart3 className="w-5 h-5" />}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 趋势图表 */}
          <div className="lg:col-span-2 space-y-6">
            {/* 每日数据趋势 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">每日数据趋势</h3>
                <div className="flex gap-4 text-sm">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-spark-primary" />
                    新用户
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-spark-accent" />
                    活动数
                  </span>
                </div>
              </div>
              <div className="h-64 flex items-end justify-between gap-2">
                {dailyStats.map((stat, index) => (
                  <div key={stat.date} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex gap-1">
                      <div 
                        className="flex-1 bg-gradient-to-t from-spark-primary to-spark-primary/60 rounded-t-lg"
                        style={{ height: `${(stat.users / 250) * 100}%` }}
                      />
                      <div 
                        className="flex-1 bg-gradient-to-t from-spark-accent to-spark-accent/60 rounded-t-lg"
                        style={{ height: `${(stat.activities / 30) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{stat.date}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 用户增长趋势 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold text-gray-900">用户增长趋势</h3>
                <div className="flex gap-4 text-sm">
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-blue-500" />
                    新增用户
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-emerald-500" />
                    活跃用户
                  </span>
                </div>
              </div>
              <div className="h-48 flex items-end justify-between gap-4">
                {userGrowth.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex gap-2 justify-center">
                      <div 
                        className="w-4 bg-gradient-to-t from-blue-500 to-blue-400 rounded-t-lg"
                        style={{ height: `${(data.newUsers / 3000) * 100}%` }}
                      />
                      <div 
                        className="w-4 bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg"
                        style={{ height: `${(data.activeUsers / 12000) * 100}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{data.month}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* 右侧数据 */}
          <div className="space-y-6">
            {/* 分类统计 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">活动分类分布</h3>
              <div className="space-y-4">
                {categoryStats.map((category) => (
                  <div key={category.name}>
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">{category.name}</span>
                      <span className="text-gray-900 font-medium">{category.count}场 ({category.percent}%)</span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={cn("h-full rounded-full", category.color)}
                        style={{ width: `${category.percent}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* 收入统计 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">收入统计</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">今日收入</span>
                  <span className="font-semibold text-gray-900">¥8,650</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">本周收入</span>
                  <span className="font-semibold text-gray-900">¥52,340</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                  <span className="text-sm text-gray-600">本月收入</span>
                  <span className="font-semibold text-gray-900">¥186,420</span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gradient-to-r from-spark-primary/10 to-spark-accent/10 rounded-xl">
                  <span className="text-sm text-gray-700">累计收入</span>
                  <span className="font-bold text-spark-primary">¥1,286,540</span>
                </div>
              </div>
            </motion.div>

            {/* 热门活动排行 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">热门活动排行</h3>
              <div className="space-y-3">
                {[
                  { name: '西湖晨间徒步', participants: 156, rank: 1 },
                  { name: '狼人杀之夜', participants: 128, rank: 2 },
                  { name: '手冲咖啡体验', participants: 98, rank: 3 },
                  { name: '城市骑行探索', participants: 87, rank: 4 },
                  { name: '周末读书会', participants: 76, rank: 5 },
                ].map((activity, index) => (
                  <div key={activity.name} className="flex items-center gap-3">
                    <span className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold",
                      index < 3 ? "bg-gradient-to-br from-amber-400 to-orange-400 text-white" : "bg-gray-100 text-gray-600"
                    )}>
                      {activity.rank}
                    </span>
                    <span className="flex-1 text-sm text-gray-700 truncate">{activity.name}</span>
                    <span className="text-sm text-gray-500">{activity.participants}人</span>
                  </div>
                ))}
              </div>
            </motion.div>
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
  change,
  trend,
  color,
  textColor,
  icon
}: { 
  label: string
  value: string
  change: string
  trend: 'up' | 'down'
  color: string
  textColor: string
  icon: React.ReactNode
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/30"
    >
      <div className={cn("w-10 h-10 rounded-xl flex items-center justify-center mb-3", color, textColor)}>
        {icon}
      </div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        <span className={cn(
          "text-xs font-medium px-2 py-1 rounded-full",
          trend === 'up' ? "bg-emerald-100 text-emerald-700" : "bg-red-100 text-red-700"
        )}>
          {change}
        </span>
      </div>
    </motion.div>
  )
}
