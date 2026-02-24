'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  TrendingUp,
  Users,
  Calendar,
  DollarSign,
  Plus,
  ChevronRight,
  Star,
  MoreHorizontal,
  BarChart3,
  ArrowUpRight,
  QrCode,
  Clock
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  activities, 
  hosts,
  getHostById,
  type Activity 
} from '@/lib/data/activity-data'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 模拟主理人数据
const hostData = {
  ...hosts[0],
  monthlyIncome: 8560,
  monthlyParticipants: 48,
  monthlyEvents: 4,
  growthRate: 23,
}

// 主理人活动
const hostActivities = activities.filter(a => a.hostId === hostData.id)

// 收入数据
const incomeData = [
  { month: '1月', amount: 4200 },
  { month: '2月', amount: 6800 },
  { month: '3月', amount: 8560 },
]

export default function HostDashboardPage() {
  const [activeTab, setActiveTab] = React.useState('ongoing')

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* 顶部导航 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-4">
              <Link href="/me" className="flex items-center gap-2 text-gray-600 hover:text-gray-900">
                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                  <ChevronRight className="w-5 h-5 rotate-180" />
                </div>
              </Link>
              <h1 className="text-lg font-semibold text-gray-900">主理人工作台</h1>
            </div>

            <div className="flex items-center gap-3">
              <Badge className="bg-amber-100 text-amber-700 border-0">
                <Star className="w-3 h-3 mr-1 fill-amber-700" />
                {hostData.level}级主理人
              </Badge>
              <Avatar className="w-9 h-9">
                <AvatarImage src={hostData.avatar} />
                <AvatarFallback>{hostData.nickname[0]}</AvatarFallback>
              </Avatar>
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="pt-16">
        {/* 数据概览 */}
        <section className="bg-white border-b border-gray-100">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <DataCard
                icon={<DollarSign className="w-5 h-5" />}
                label="本月收入"
                value={`¥${hostData.monthlyIncome}`}
                trend={`+${hostData.growthRate}%`}
                trendUp
                delay={0}
              />
              <DataCard
                icon={<Users className="w-5 h-5" />}
                label="本月参与"
                value={hostData.monthlyParticipants.toString()}
                trend="+12人"
                trendUp
                delay={0.1}
              />
              <DataCard
                icon={<Calendar className="w-5 h-5" />}
                label="本月活动"
                value={hostData.monthlyEvents.toString()}
                trend="进行中"
                delay={0.2}
              />
              <DataCard
                icon={<Star className="w-5 h-5" />}
                label="综合评分"
                value={hostData.score.toString()}
                trend="优秀"
                trendUp
                delay={0.3}
              />
            </div>
          </div>
        </section>

        {/* 快捷操作 */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-wrap gap-3">
            <Link href="/host/activity/create">
              <Button className="bg-gray-900 hover:bg-gray-800 rounded-full h-11 px-6">
                <Plus className="w-4 h-4 mr-2" />
                创建活动
              </Button>
            </Link>
            <Button variant="outline" className="rounded-full h-11 px-6">
              <QrCode className="w-4 h-4 mr-2" />
              扫码签到
            </Button>
            <Button variant="outline" className="rounded-full h-11 px-6">
              <BarChart3 className="w-4 h-4 mr-2" />
              数据报表
            </Button>
          </div>
        </section>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左侧：活动管理 */}
            <div className="lg:col-span-2">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="flex items-center justify-between mb-6">
                  <TabsList className="bg-white border border-gray-100 p-1 rounded-xl">
                    <TabsTrigger 
                      value="ongoing"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      进行中
                    </TabsTrigger>
                    <TabsTrigger 
                      value="upcoming"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      待开始
                    </TabsTrigger>
                    <TabsTrigger 
                      value="past"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      已结束
                    </TabsTrigger>
                  </TabsList>
                  <Link href="/host/activities" className="text-sm text-rose-500 hover:text-rose-600 flex items-center">
                    全部活动
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>

                <TabsContent value="ongoing" className="mt-0">
                  <div className="space-y-4">
                    {hostActivities
                      .filter(a => a.status === 'open')
                      .map((activity, index) => (
                        <HostActivityCard key={activity.id} activity={activity} index={index} />
                      ))}
                  </div>
                </TabsContent>

                <TabsContent value="upcoming" className="mt-0">
                  <div className="space-y-4">
                    {hostActivities.map((activity, index) => (
                      <HostActivityCard key={activity.id} activity={activity} index={index} />
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="past" className="mt-0">
                  <EmptyState />
                </TabsContent>
              </Tabs>
            </div>

            {/* 右侧：收入统计 */}
            <div className="space-y-6">
              {/* 收入趋势 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOutExpo }}
                className="bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-gray-900">收入趋势</h3>
                  <select className="text-sm bg-gray-50 border-0 rounded-lg px-3 py-1">
                    <option>近3个月</option>
                    <option>近半年</option>
                    <option>近一年</option>
                  </select>
                </div>
                
                {/* 简单柱状图 */}
                <div className="flex items-end justify-between h-40 gap-4">
                  {incomeData.map((data, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full bg-gradient-to-t from-rose-500 to-rose-300 rounded-t-lg transition-all duration-500"
                        style={{ height: `${(data.amount / 10000) * 100}%` }}
                      />
                      <span className="text-xs text-gray-500">{data.month}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-500">累计收入</span>
                    <span className="text-2xl font-bold text-gray-900">
                      ¥{incomeData.reduce((sum, d) => sum + d.amount, 0)}
                    </span>
                  </div>
                </div>
              </motion.div>

              {/* 可提现金额 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: easeOutExpo }}
                className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-6 text-white"
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-white/70">可提现金额</span>
                  <Clock className="w-5 h-5 text-white/50" />
                </div>
                <div className="text-3xl font-bold mb-6">¥6,240</div>
                <Button className="w-full bg-white text-gray-900 hover:bg-white/90 rounded-xl h-12">
                  申请提现
                </Button>
                <p className="text-xs text-white/50 mt-3 text-center">
                  提现将在1-3个工作日到账
                </p>
              </motion.div>

              {/* 主理人等级 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: easeOutExpo }}
                className="bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">等级进度</h3>
                  <Badge className="bg-amber-100 text-amber-700">
                    {hostData.level}级
                  </Badge>
                </div>
                <p className="text-sm text-gray-500 mb-4">
                  再举办 2 场活动可升级到 A 级
                </p>
                <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full w-3/4 bg-gradient-to-r from-amber-400 to-amber-500 rounded-full" />
                </div>
                <div className="flex justify-between mt-2 text-xs text-gray-500">
                  <span>已举办 {hostData.eventCount} 场</span>
                  <span>目标 25 场</span>
                </div>

                <div className="mt-6 pt-6 border-t border-gray-100 space-y-3">
                  <div className="flex items-center gap-2 text-sm">
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                    <span className="text-gray-600">A级权益：快速审核</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <ArrowUpRight className="w-4 h-4 text-emerald-500" />
                    <span className="text-gray-600">A级权益：单场限额50人</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

// 数据卡片
function DataCard({ 
  icon, 
  label, 
  value, 
  trend,
  trendUp,
  delay 
}: { 
  icon: React.ReactNode
  label: string
  value: string
  trend?: string
  trendUp?: boolean
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: easeOutExpo }}
      className="bg-gray-50 rounded-2xl p-5 hover:bg-gray-100 transition-colors"
    >
      <div className="flex items-center gap-2 text-gray-500 mb-2">
        {icon}
        <span className="text-sm">{label}</span>
      </div>
      <div className="flex items-end justify-between">
        <span className="text-2xl font-bold text-gray-900">{value}</span>
        {trend && (
          <span className={cn(
            "text-xs font-medium",
            trendUp ? "text-emerald-600" : "text-gray-500"
          )}>
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  )
}

// 主理人活动卡片
function HostActivityCard({ activity, index }: { activity: Activity; index: number }) {
  const progressPercent = (activity.currentMembers / activity.maxMembers) * 100
  const isAlmostFull = activity.currentMembers >= activity.maxMembers * 0.8

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: easeOutExpo }}
      className="bg-white rounded-2xl p-5 border border-gray-100 hover:border-gray-200 hover:shadow-md transition-all duration-300"
    >
      <div className="flex gap-4">
        <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
          <img
            src={activity.coverImage}
            alt={activity.title}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-semibold text-gray-900">{activity.title}</h3>
              <p className="text-sm text-gray-500 mt-1">{formatDate(activity.startTime)}</p>
            </div>
            <Badge className={cn(
              "flex-shrink-0",
              isAlmostFull ? "bg-orange-100 text-orange-700" : "bg-emerald-100 text-emerald-700"
            )}>
              {isAlmostFull ? '即将满员' : '报名中'}
            </Badge>
          </div>

          {/* 报名进度 */}
          <div className="mt-3">
            <div className="flex items-center justify-between text-sm mb-1">
              <span className="text-gray-500">报名进度</span>
              <span className={cn(
                "font-medium",
                isAlmostFull ? "text-orange-600" : "text-gray-900"
              )}>
                {activity.currentMembers}/{activity.maxMembers}人
              </span>
            </div>
            <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
              <div 
                className={cn(
                  "h-full rounded-full transition-all duration-500",
                  isAlmostFull ? "bg-orange-500" : "bg-emerald-500"
                )}
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex items-center gap-2 mt-4">
            <Link href={`/host/activity/${activity.id}/registrations`}>
              <Button size="sm" variant="outline" className="rounded-full">
                查看名单
              </Button>
            </Link>
            <Button size="sm" variant="outline" className="rounded-full">
              编辑活动
            </Button>
            <Button size="sm" className="rounded-full bg-gray-900 hover:bg-gray-800">
              推广
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

// 空状态
function EmptyState() {
  return (
    <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
      <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
        <Calendar className="w-8 h-8 text-gray-400" />
      </div>
      <p className="text-gray-500">暂无活动</p>
      <Link href="/host/activity/create">
        <Button className="mt-4 bg-gray-900 hover:bg-gray-800">
          <Plus className="w-4 h-4 mr-2" />
          创建活动
        </Button>
      </Link>
    </div>
  )
}

// 格式化日期
function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  const month = date.getMonth() + 1
  const day = date.getDate()
  const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
  const weekday = weekdays[date.getDay()]
  return `${month}月${day}日 ${weekday}`
}
