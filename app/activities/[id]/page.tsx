'use client'

import * as React from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import { 
  MapPin, 
  Users, 
  Calendar, 
  Clock,
  ChevronLeft,
  Heart,
  Share2,
  MessageCircle,
  CheckCircle2,
  Star,
  Shield,
  ArrowRight,
  MoreHorizontal
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Textarea } from '@/components/ui/textarea'
import { 
  getActivityById, 
  getHostById,
  getCommentsByActivityId,
  enhanceActivity,
  activities,
  categoryLabels,
  categoryColors,
  type Activity,
  type Comment
} from '@/lib/data/activity-data'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

export default function ActivityDetailPage() {
  const params = useParams()
  const activityId = params.id as string
  const activityData = getActivityById(activityId)
  const activity = activityData ? enhanceActivity(activityData) : null
  const host = activity ? getHostById(activity.hostId) : null
  const comments = activity ? getCommentsByActivityId(activityId) : []
  
  const [isLiked, setIsLiked] = React.useState(false)
  const [showRegisterModal, setShowRegisterModal] = React.useState(false)
  const [activeTab, setActiveTab] = React.useState('detail')

  if (!activity || !host) {
    return (
      <div className="min-h-screen bg-[#FAFAFA] flex items-center justify-center">
        <div className="text-center">
          <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
            <Calendar className="w-8 h-8 text-gray-400" />
          </div>
          <p className="text-gray-500">活动不存在或已下架</p>
          <Link href="/activities">
            <Button variant="outline" className="mt-4">
              <ChevronLeft className="w-4 h-4 mr-1" />
              返回活动列表
            </Button>
          </Link>
        </div>
      </div>
    )
  }

  const isAlmostFull = activity.currentMembers >= activity.maxMembers * 0.8
  const progressPercent = (activity.currentMembers / activity.maxMembers) * 100

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* 顶部导航 */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/activities" className="flex items-center gap-2 text-gray-600 hover:text-gray-900 transition-colors">
              <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center">
                <ChevronLeft className="w-5 h-5" />
              </div>
              <span className="hidden sm:inline">返回</span>
            </Link>

            <div className="flex items-center gap-2">
              <button 
                onClick={() => setIsLiked(!isLiked)}
                className={cn(
                  "w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300",
                  isLiked 
                    ? "bg-rose-50 text-rose-500" 
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                )}
              >
                <Heart className={cn("w-5 h-5", isLiked && "fill-rose-500")} />
              </button>
              <button className="w-10 h-10 rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition-colors">
                <Share2 className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* 主要内容 */}
      <main className="pt-16">
        {/* 活动头图 */}
        <div className="relative h-[50vh] min-h-[400px] max-h-[600px]">
          <img
            src={activity.coverImage}
            alt={activity.title}
            className="w-full h-full object-cover"
          />
          {/* 渐变遮罩 */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
          
          {/* 头图内容 */}
          <div className="absolute inset-0 flex items-end">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease: easeOutExpo }}
              >
                {/* 标签 */}
                <div className="flex items-center gap-2 mb-4">
                  <Badge className={cn("text-white border-0", categoryColors[activity.category])}>
                    {categoryLabels[activity.category]}
                  </Badge>
                  {activity.isTop && (
                    <Badge className="bg-amber-500 text-white border-0">
                      <Star className="w-3 h-3 mr-1 fill-white" />
                      官方推荐
                    </Badge>
                  )}
                </div>

                {/* 标题 */}
                <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 leading-tight">
                  {activity.title}
                </h1>

                {/* 快捷信息 */}
                <div className="flex flex-wrap items-center gap-4 text-white/90">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    <span>{formatDate(activity.startTime)}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    <span>{activity.city} · {activity.district}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Users className="w-4 h-4" />
                    <span>限{activity.maxMembers}人</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* 内容区域 */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 左侧内容 */}
            <div className="lg:col-span-2 space-y-6">
              {/* 主理人卡片 */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1, ease: easeOutExpo }}
                className="bg-white rounded-2xl p-6 border border-gray-100"
              >
                <div className="flex items-start gap-4">
                  <Avatar className="w-16 h-16 border-2 border-white shadow-lg">
                    <AvatarImage src={host.avatar} />
                    <AvatarFallback>{host.nickname[0]}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-lg font-semibold text-gray-900">{host.nickname}</h3>
                      <Badge variant="secondary" className="bg-amber-100 text-amber-700 border-0 text-xs">
                        {host.level}级主理人
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{host.intro}</p>
                    <div className="flex items-center gap-4 text-sm">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                        <span className="font-medium text-gray-900">{host.score}</span>
                        <span className="text-gray-500">分</span>
                      </div>
                      <div className="text-gray-500">
                        已举办 <span className="font-medium text-gray-900">{host.eventCount}</span> 场活动
                      </div>
                    </div>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-full">
                    关注
                  </Button>
                </div>
              </motion.section>

              {/* Tab 内容 */}
              <motion.section
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2, ease: easeOutExpo }}
              >
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                  <TabsList className="bg-white border border-gray-100 p-1 rounded-xl mb-6">
                    <TabsTrigger 
                      value="detail" 
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      活动详情
                    </TabsTrigger>
                    <TabsTrigger 
                      value="schedule"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      行程安排
                    </TabsTrigger>
                    <TabsTrigger 
                      value="comments"
                      className="rounded-lg data-[state=active]:bg-gray-900 data-[state=active]:text-white"
                    >
                      讨论 ({comments.length})
                    </TabsTrigger>
                  </TabsList>

                  <TabsContent value="detail" className="mt-0">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100 space-y-6">
                      {/* 活动信息 */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">活动信息</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <InfoItem 
                            icon={<Calendar className="w-5 h-5" />} 
                            label="活动时间"
                            value={`${formatDate(activity.startTime)} - ${formatTime(activity.endTime)}`}
                          />
                          <InfoItem 
                            icon={<Clock className="w-5 h-5" />} 
                            label="报名截止"
                            value={formatDate(activity.deadline)}
                          />
                          <InfoItem 
                            icon={<MapPin className="w-5 h-5" />} 
                            label="活动地点"
                            value={`${activity.city}${activity.district}${activity.address}`}
                          />
                          <InfoItem 
                            icon={<Users className="w-5 h-5" />} 
                            label="人数限制"
                            value={`1-${activity.maxMembers}人`}
                          />
                        </div>
                      </div>

                      {/* 活动介绍 */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">活动介绍</h3>
                        <div className="prose prose-gray max-w-none">
                          <p className="text-gray-600 leading-relaxed">
                            这是一次精心策划的{categoryLabels[activity.category]}活动，
                            由{host.level}级主理人{host.nickname}亲自带队。
                            我们将一起度过一个难忘的{activity.title}时光。
                          </p>
                          <p className="text-gray-600 leading-relaxed mt-4">
                            无论你是第一次参加还是老朋友，都能在这里找到归属感。
                            我们相信，真实的社交发生在面对面的交流中。
                          </p>
                        </div>
                      </div>

                      {/* 标签 */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">活动标签</h3>
                        <div className="flex flex-wrap gap-2">
                          {activity.tags.map(tag => (
                            <Badge key={tag} variant="secondary" className="bg-gray-100 text-gray-700 hover:bg-gray-200">
                              #{tag}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      {/* 费用说明 */}
                      <div className="bg-amber-50 rounded-xl p-4 border border-amber-100">
                        <h4 className="font-medium text-amber-900 mb-2">费用说明</h4>
                        <p className="text-sm text-amber-800">
                          费用包含：活动组织、材料费、保险<br />
                          费用不含：个人消费、交通费（除特别说明外）
                        </p>
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="schedule" className="mt-0">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100">
                      <h3 className="text-lg font-semibold text-gray-900 mb-6">行程安排</h3>
                      <div className="space-y-6">
                        {[
                          { time: '08:00', title: '集合签到', desc: '指定地点集合，签到领取物资' },
                          { time: '08:30', title: '出发', desc: '统一乘车前往目的地' },
                          { time: '10:00', title: '活动开始', desc: '主理人介绍活动流程和注意事项' },
                          { time: '12:00', title: '午餐休息', desc: '享用午餐，自由交流' },
                          { time: '14:00', title: '继续活动', desc: '下午的活动环节' },
                          { time: '17:00', title: '结束返程', desc: '集合返程，期待下次相聚' },
                        ].map((item, index) => (
                          <div key={index} className="flex gap-4">
                            <div className="flex flex-col items-center">
                              <div className="w-3 h-3 rounded-full bg-rose-500" />
                              {index < 5 && <div className="w-0.5 h-full bg-gray-200 mt-1" />}
                            </div>
                            <div className="pb-6">
                              <div className="text-sm font-medium text-rose-600 mb-1">{item.time}</div>
                              <h4 className="font-medium text-gray-900">{item.title}</h4>
                              <p className="text-sm text-gray-500 mt-1">{item.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>

                  <TabsContent value="comments" className="mt-0">
                    <div className="bg-white rounded-2xl p-6 border border-gray-100">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="text-lg font-semibold text-gray-900">活动讨论</h3>
                        <span className="text-sm text-gray-500">报名后可参与讨论</span>
                      </div>

                      {/* 评论输入框 */}
                      <div className="flex gap-3 mb-6">
                        <Avatar className="w-10 h-10">
                          <AvatarImage src="https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop" />
                          <AvatarFallback>我</AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <Textarea 
                            placeholder="写下你的问题或想法..."
                            className="resize-none border-gray-200 focus:border-rose-300 focus:ring-rose-100"
                          />
                          <div className="flex justify-end mt-2">
                            <Button size="sm" className="bg-gray-900 hover:bg-gray-800">
                              发送
                            </Button>
                          </div>
                        </div>
                      </div>

                      {/* 评论列表 */}
                      <div className="space-y-4">
                        {comments.map((comment) => (
                          <div key={comment.id} className="flex gap-3 p-4 rounded-xl bg-gray-50">
                            <Avatar className="w-10 h-10">
                              <AvatarImage src={comment.user.avatar} />
                              <AvatarFallback>{comment.user.nickname[0]}</AvatarFallback>
                            </Avatar>
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <span className="font-medium text-gray-900">{comment.user.nickname}</span>
                                {comment.isHost && (
                                  <Badge className="bg-rose-100 text-rose-700 border-0 text-xs">
                                    主理人
                                  </Badge>
                                )}
                                <span className="text-xs text-gray-400">
                                  {formatRelativeTime(comment.createdAt)}
                                </span>
                              </div>
                              <p className="text-gray-600">{comment.content}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </TabsContent>
                </Tabs>
              </motion.section>
            </div>

            {/* 右侧报名卡片 - 悬浮固定 */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3, ease: easeOutExpo }}
                className="lg:sticky lg:top-24"
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-lg shadow-gray-200/50">
                  {/* 价格 */}
                  <div className="flex items-baseline gap-2 mb-6">
                    <span className="text-3xl font-bold text-gray-900">¥{activity.price}</span>
                    {activity.originalPrice && (
                      <span className="text-lg text-gray-400 line-through">¥{activity.originalPrice}</span>
                    )}
                    <span className="text-sm text-gray-500">/人</span>
                  </div>

                  {/* 报名进度 */}
                  <div className="mb-6">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="text-gray-600">报名进度</span>
                      <span className={cn(
                        "font-medium",
                        isAlmostFull ? "text-orange-500" : "text-gray-900"
                      )}>
                        {activity.currentMembers}/{activity.maxMembers}人
                      </span>
                    </div>
                    <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-500",
                          isAlmostFull ? "bg-orange-500" : "bg-rose-500"
                        )}
                        style={{ width: `${progressPercent}%` }}
                      />
                    </div>
                    {isAlmostFull && (
                      <p className="text-xs text-orange-500 mt-2 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        即将满员，抓紧报名
                      </p>
                    )}
                  </div>

                  {/* 已报名用户 */}
                  <div className="mb-6">
                    <p className="text-sm text-gray-600 mb-3">已报名小伙伴</p>
                    <div className="flex items-center">
                      <div className="flex -space-x-2">
                        {[
                          'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
                          'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
                          'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop',
                          'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop',
                        ].map((src, i) => (
                          <Avatar key={i} className="w-8 h-8 border-2 border-white">
                            <AvatarImage src={src} />
                          </Avatar>
                        ))}
                      </div>
                      <span className="ml-3 text-sm text-gray-500">
                        等 {activity.currentMembers} 人已报名
                      </span>
                    </div>
                    <div className="flex items-center gap-4 mt-3 text-sm text-gray-500">
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-blue-400" />
                        {activity.maleCount} 位男生
                      </span>
                      <span className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-pink-400" />
                        {activity.femaleCount} 位女生
                      </span>
                    </div>
                  </div>

                  {/* 报名按钮 */}
                  <Button 
                    className="w-full h-12 bg-gray-900 hover:bg-gray-800 text-white rounded-xl font-medium text-base"
                    onClick={() => setShowRegisterModal(true)}
                  >
                    立即报名
                    <ArrowRight className="w-5 h-5 ml-1" />
                  </Button>

                  {/* 保障信息 */}
                  <div className="mt-4 pt-4 border-t border-gray-100 space-y-2">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <Shield className="w-4 h-4 text-emerald-500" />
                      <span>平台担保交易，安全保障</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <span>活动前48小时可全额退款</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      {/* 报名弹窗 */}
      <AnimatePresence>
        {showRegisterModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setShowRegisterModal(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="bg-white rounded-2xl p-6 max-w-md w-full"
              onClick={e => e.stopPropagation()}
            >
              <div className="text-center mb-6">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-rose-100 flex items-center justify-center">
                  <Heart className="w-8 h-8 text-rose-500" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900">确认报名</h3>
                <p className="text-gray-500 mt-2">{activity.title}</p>
              </div>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">活动时间</span>
                  <span className="text-gray-900">{formatDate(activity.startTime)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">活动地点</span>
                  <span className="text-gray-900">{activity.city}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">报名费用</span>
                  <span className="text-xl font-bold text-gray-900">¥{activity.price}</span>
                </div>
              </div>

              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 h-12"
                  onClick={() => setShowRegisterModal(false)}
                >
                  再想想
                </Button>
                <Button 
                  className="flex-1 h-12 bg-gray-900 hover:bg-gray-800"
                  onClick={() => setShowRegisterModal(false)}
                >
                  确认支付
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// 信息项组件
function InfoItem({ icon, label, value }: { icon: React.ReactNode; label: string; value: string }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-10 h-10 rounded-xl bg-gray-50 flex items-center justify-center text-gray-500">
        {icon}
      </div>
      <div>
        <div className="text-sm text-gray-500">{label}</div>
        <div className="font-medium text-gray-900">{value}</div>
      </div>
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

// 格式化时间
function formatTime(dateStr: string): string {
  const date = new Date(dateStr)
  const hours = date.getHours().toString().padStart(2, '0')
  const minutes = date.getMinutes().toString().padStart(2, '0')
  return `${hours}:${minutes}`
}

// 格式化相对时间 - 使用固定参考日期避免 hydration 不匹配
function formatRelativeTime(dateStr: string): string {
  const date = new Date(dateStr)
  // 使用固定的参考日期而不是 new Date()，避免服务器和客户端不一致
  const referenceDate = new Date('2025-03-15T12:00:00')
  const diff = referenceDate.getTime() - date.getTime()
  const days = Math.floor(diff / (1000 * 60 * 60 * 24))
  
  if (days <= 0) return '今天'
  if (days === 1) return '昨天'
  if (days < 7) return `${days}天前`
  if (days < 30) return `${Math.floor(days / 7)}周前`
  return `${Math.floor(days / 30)}月前`
}
