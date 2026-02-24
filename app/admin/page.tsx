'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  LayoutDashboard,
  Calendar,
  Users,
  Crown,
  MessageSquare,
  Settings,
  Search,
  Bell,
  ChevronRight,
  TrendingUp,
  TrendingDown,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Clock,
  Eye,
  ArrowUpRight,
  BarChart3,
  PieChart,
  Activity as ActivityIcon
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { activities, hosts, users, type Activity, type Host } from '@/lib/data/activity-data'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 格式化数字，避免 hydration 不匹配
function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
}

// 模拟统计数据
const stats = {
  totalUsers: 12580,
  totalActivities: 342,
  pendingAudits: 12,
  todayRevenue: 8650,
  userGrowth: 15.3,
  activityGrowth: 8.7,
  revenueGrowth: 23.5,
}

// 待审核活动
const pendingActivities = activities.filter(a => a.status === 'open').slice(0, 3)

// 待审核主理人
const pendingHosts = hosts.filter(h => h.level === 'C').slice(0, 2)

export default function AdminDashboardPage() {
  const [activeTab, setActiveTab] = React.useState('overview')

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* 侧边栏 */}
      <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white/80 backdrop-blur-xl border-r border-gray-200/80 z-50 hidden lg:block shadow-xl shadow-gray-200/50">
        <div className="p-6">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-spark-primary to-spark-accent flex items-center justify-center">
              <span className="text-white font-bold text-sm">S</span>
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-gray-900">Spark</span>
              <span className="text-xs text-gray-500">管理后台</span>
            </div>
          </Link>
        </div>

        <nav className="px-4 pb-6">
          <div className="space-y-1">
            <NavItem icon={<LayoutDashboard className="w-5 h-5" />} label="概览" href="/admin" active />
            <NavItem icon={<Calendar className="w-5 h-5" />} label="活动管理" href="/admin/activities" />
            <NavItem icon={<Crown className="w-5 h-5" />} label="主理人管理" href="/admin/hosts" />
            <NavItem icon={<Users className="w-5 h-5" />} label="用户管理" href="/admin/users" />
            <NavItem icon={<MessageSquare className="w-5 h-5" />} label="内容审核" href="/admin/content" />
            <NavItem icon={<BarChart3 className="w-5 h-5" />} label="数据统计" href="/admin/analytics" />
            <NavItem icon={<Settings className="w-5 h-5" />} label="系统设置" href="/admin/settings" />
          </div>
        </nav>
      </aside>

      {/* 主内容区 */}
      <div className="lg:ml-64">
        {/* 顶部导航 */}
        <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-200">
          <div className="flex items-center justify-between h-16 px-4 sm:px-6 lg:px-8">
            {/* 搜索框 */}
            <div className="flex-1 max-w-md">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input
                  type="text"
                  placeholder="搜索活动、用户、主理人..."
                  className="pl-10 bg-gray-50 border-0 rounded-full"
                />
              </div>
            </div>

            {/* 右侧操作 */}
            <div className="flex items-center gap-4">
              <button className="relative w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors">
                <Bell className="w-5 h-5" />
                <span className="absolute top-0 right-0 w-4 h-4 bg-rose-500 rounded-full text-xs text-white flex items-center justify-center">
                  3
                </span>
              </button>
              <div className="flex items-center gap-3">
                <Avatar className="w-9 h-9">
                  <AvatarImage src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop" />
                  <AvatarFallback>管理员</AvatarFallback>
                </Avatar>
                <div className="hidden sm:block">
                  <p className="text-sm font-medium text-gray-900">张运营</p>
                  <p className="text-xs text-gray-500">超级管理员</p>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* 主要内容 */}
        <main className="p-4 sm:p-6 lg:p-8">
          {/* 页面标题 */}
          <div className="mb-8">
            <h1 className="text-2xl font-bold text-gray-900">控制台概览</h1>
            <p className="text-gray-500 mt-1">欢迎回来，今日有 {stats.pendingAudits} 项待处理</p>
          </div>

          {/* 数据卡片 */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <StatCard
              icon={<Users className="w-5 h-5 text-blue-600" />}
              label="总用户数"
              value={formatNumber(stats.totalUsers)}
              trend={`+${stats.userGrowth}%`}
              trendUp
              color="bg-blue-50"
              delay={0}
            />
            <StatCard
              icon={<Calendar className="w-5 h-5 text-emerald-600" />}
              label="活动总数"
              value={stats.totalActivities.toString()}
              trend={`+${stats.activityGrowth}%`}
              trendUp
              color="bg-emerald-50"
              delay={0.1}
            />
            <StatCard
              icon={<Clock className="w-5 h-5 text-amber-600" />}
              label="待审核"
              value={stats.pendingAudits.toString()}
              trend="需处理"
              color="bg-amber-50"
              delay={0.2}
            />
            <StatCard
              icon={<TrendingUp className="w-5 h-5 text-rose-600" />}
              label="今日收入"
              value={`¥${formatNumber(stats.todayRevenue)}`}
              trend={`+${stats.revenueGrowth}%`}
              trendUp
              color="bg-rose-50"
              delay={0.3}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左侧：待审核 */}
            <div className="lg:col-span-2 space-y-6">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <div className="flex items-center justify-between mb-6">
                  <TabsList className="bg-white border border-gray-200 p-1 rounded-xl">
                    <TabsTrigger 
                      value="overview"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      待审核活动
                    </TabsTrigger>
                    <TabsTrigger 
                      value="hosts"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      待审核主理人
                    </TabsTrigger>
                  </TabsList>
                </div>

                <TabsContent value="overview" className="mt-0">
                  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">待审核活动</h3>
                      <Link href="/admin/activities" className="text-sm text-rose-500 hover:text-rose-600">
                        查看全部
                      </Link>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {pendingActivities.map((activity, index) => (
                        <ActivityAuditItem key={activity.id} activity={activity} index={index} />
                      ))}
                    </div>
                  </div>
                </TabsContent>

                <TabsContent value="hosts" className="mt-0">
                  <div className="bg-white rounded-2xl border border-gray-200 overflow-hidden">
                    <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                      <h3 className="font-semibold text-gray-900">待审核主理人</h3>
                      <Link href="/admin/hosts" className="text-sm text-rose-500 hover:text-rose-600">
                        查看全部
                      </Link>
                    </div>
                    <div className="divide-y divide-gray-100">
                      {pendingHosts.map((host, index) => (
                        <HostAuditItem key={host.id} host={host} index={index} />
                      ))}
                    </div>
                  </div>
                </TabsContent>
              </Tabs>

              {/* 活动趋势图 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOutExpo }}
                className="bg-white rounded-2xl border border-gray-200 p-6"
              >
                <div className="flex items-center justify-between mb-6">
                  <h3 className="font-semibold text-gray-900">活动趋势</h3>
                  <select className="text-sm bg-gray-50 border-0 rounded-lg px-3 py-1">
                    <option>近7天</option>
                    <option>近30天</option>
                    <option>近90天</option>
                  </select>
                </div>
                
                {/* 简化的趋势图 */}
                <div className="h-48 flex items-end justify-between gap-2">
                  {[65, 45, 80, 55, 90, 70, 85].map((height, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div 
                        className="w-full bg-gradient-to-t from-gray-900 to-gray-600 rounded-t-lg transition-all duration-500"
                        style={{ height: `${height}%` }}
                      />
                      <span className="text-xs text-gray-500">
                        {['周一', '周二', '周三', '周四', '周五', '周六', '周日'][index]}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* 右侧：快捷操作和数据 */}
            <div className="space-y-6">
              {/* 快捷操作 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: easeOutExpo }}
                className="bg-white rounded-2xl border border-gray-200 p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-4">快捷操作</h3>
                <div className="space-y-3">
                  <QuickActionButton 
                    icon={<CheckCircle2 className="w-5 h-5" />}
                    label="审核活动"
                    count={stats.pendingAudits}
                    href="/admin/activities"
                  />
                  <QuickActionButton 
                    icon={<Crown className="w-5 h-5" />}
                    label="审核主理人"
                    count={2}
                    href="/admin/hosts"
                  />
                  <QuickActionButton 
                    icon={<MessageSquare className="w-5 h-5" />}
                    label="评论管理"
                    count={5}
                    href="/admin/content"
                  />
                  <QuickActionButton 
                    icon={<BarChart3 className="w-5 h-5" />}
                    label="数据报表"
                    href="/admin/analytics"
                  />
                </div>
              </motion.div>

              {/* 热门分类 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4, ease: easeOutExpo }}
                className="bg-white rounded-2xl border border-gray-200 p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-4">热门分类</h3>
                <div className="space-y-4">
                  {[
                    { name: '户外活动', count: 89, percent: 35 },
                    { name: '桌游派对', count: 67, percent: 26 },
                    { name: '美食体验', count: 54, percent: 21 },
                    { name: '文艺创作', count: 32, percent: 12 },
                    { name: '运动健身', count: 16, percent: 6 },
                  ].map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between text-sm mb-1">
                        <span className="text-gray-600">{item.name}</span>
                        <span className="text-gray-900 font-medium">{item.count}场</span>
                      </div>
                      <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-gray-900 rounded-full"
                          style={{ width: `${item.percent}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              {/* 系统状态 */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5, ease: easeOutExpo }}
                className="bg-white rounded-2xl border border-gray-200 p-6"
              >
                <h3 className="font-semibold text-gray-900 mb-4">系统状态</h3>
                <div className="space-y-3">
                  <StatusItem label="服务器状态" status="正常" statusColor="text-emerald-600" />
                  <StatusItem label="数据库连接" status="正常" statusColor="text-emerald-600" />
                  <StatusItem label="消息队列" status="正常" statusColor="text-emerald-600" />
                  <StatusItem label="支付服务" status="正常" statusColor="text-emerald-600" />
                </div>
              </motion.div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

// 导航项
function NavItem({ 
  icon, 
  label, 
  href,
  active
}: { 
  icon: React.ReactNode
  label: string
  href: string
  active?: boolean
}) {
  return (
    <Link href={href}>
      <div className={cn(
        "flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-300 group",
        active 
          ? "bg-gradient-to-r from-spark-primary to-spark-accent text-white shadow-lg shadow-spark-primary/25" 
          : "text-gray-600 hover:bg-gradient-to-r hover:from-spark-primary/5 hover:to-spark-accent/5 hover:text-spark-primary"
      )}>
        <div className={cn(
          "transition-transform duration-300",
          active ? "" : "group-hover:scale-110"
        )}>
          {icon}
        </div>
        <span className="font-medium">{label}</span>
        {active && (
          <motion.div 
            layoutId="activeNav"
            className="ml-auto w-1.5 h-1.5 rounded-full bg-white"
          />
        )}
      </div>
    </Link>
  )
}

// 统计卡片
function StatCard({ 
  icon, 
  label, 
  value, 
  trend,
  trendUp,
  color,
  delay
}: { 
  icon: React.ReactNode
  label: string
  value: string
  trend?: string
  trendUp?: boolean
  color: string
  delay: number
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: easeOutExpo }}
      whileHover={{ y: -4, transition: { duration: 0.2 } }}
      className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200/80 shadow-lg shadow-gray-200/30 hover:shadow-xl hover:shadow-spark-primary/10 hover:border-spark-primary/20 transition-all duration-300 group"
    >
      <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110", color)}>
        {icon}
      </div>
      <p className="text-sm text-gray-500 mb-1">{label}</p>
      <div className="flex items-end justify-between">
        <span className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent">{value}</span>
        {trend && (
          <span className={cn(
            "text-xs font-medium flex items-center gap-1 px-2 py-1 rounded-full",
            trendUp ? "bg-emerald-100 text-emerald-700" : "bg-gray-100 text-gray-600"
          )}>
            {trendUp && <TrendingUp className="w-3 h-3" />}
            {trend}
          </span>
        )}
      </div>
    </motion.div>
  )
}

// 活动审核项
function ActivityAuditItem({ activity, index }: { activity: Activity; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="px-6 py-4 hover:bg-gradient-to-r hover:from-spark-primary/5 hover:to-transparent transition-all duration-300 group"
    >
      <div className="flex items-center gap-4">
        <div className="w-16 h-16 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0 shadow-md group-hover:shadow-lg transition-shadow duration-300">
          <img src={activity.coverImage} alt={activity.title} className="w-full h-full object-cover" />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-medium text-gray-900 truncate group-hover:text-spark-primary transition-colors">{activity.title}</h4>
          <p className="text-sm text-gray-500">{activity.city} · {activity.price}元/人</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="rounded-full text-emerald-600 border-emerald-200 hover:bg-emerald-50 hover:border-emerald-300 transition-all">
            <CheckCircle2 className="w-4 h-4 mr-1" />
            通过
          </Button>
          <Button size="sm" variant="outline" className="rounded-full text-red-600 border-red-200 hover:bg-red-50 hover:border-red-300 transition-all">
            <XCircle className="w-4 h-4 mr-1" />
            拒绝
          </Button>
          <Button size="sm" variant="ghost" className="rounded-full hover:bg-gray-100">
            <Eye className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// 主理人审核项
function HostAuditItem({ host, index }: { host: Host; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="px-6 py-4 hover:bg-gray-50 transition-colors"
    >
      <div className="flex items-center gap-4">
        <Avatar className="w-12 h-12">
          <AvatarImage src={host.avatar} />
          <AvatarFallback>{host.nickname[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h4 className="font-medium text-gray-900">{host.nickname}</h4>
            <Badge variant="secondary" className="text-xs">{host.level}级申请</Badge>
          </div>
          <p className="text-sm text-gray-500 truncate">{host.intro}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="rounded-full text-emerald-600 border-emerald-200 hover:bg-emerald-50">
            <CheckCircle2 className="w-4 h-4 mr-1" />
            通过
          </Button>
          <Button size="sm" variant="outline" className="rounded-full text-red-600 border-red-200 hover:bg-red-50">
            <XCircle className="w-4 h-4 mr-1" />
            拒绝
          </Button>
        </div>
      </div>
    </motion.div>
  )
}

// 快捷操作按钮
function QuickActionButton({ 
  icon, 
  label, 
  count,
  href
}: { 
  icon: React.ReactNode
  label: string
  count?: number
  href: string
}) {
  return (
    <Link href={href}>
      <div className="flex items-center justify-between p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors group">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center text-gray-600 shadow-sm">
            {icon}
          </div>
          <span className="font-medium text-gray-900">{label}</span>
        </div>
        <div className="flex items-center gap-2">
          {count !== undefined && (
            <Badge className="bg-rose-100 text-rose-700 border-0">
              {count}
            </Badge>
          )}
          <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
        </div>
      </div>
    </Link>
  )
}

// 状态项
function StatusItem({ 
  label, 
  status,
  statusColor
}: { 
  label: string
  status: string
  statusColor: string
}) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-sm text-gray-600">{label}</span>
      <span className={cn("text-sm font-medium flex items-center gap-1", statusColor)}>
        <span className="w-2 h-2 rounded-full bg-current" />
        {status}
      </span>
    </div>
  )
}
