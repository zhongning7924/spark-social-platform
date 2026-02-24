'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  MessageSquare,
  Search,
  Flag,
  CheckCircle2,
  XCircle,
  Eye,
  ArrowLeft,
  Filter,
  AlertTriangle,
  Clock
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

// 模拟举报内容数据
const mockReports = [
  {
    id: 'report_1',
    type: 'post',
    content: '今天去了故宫，秋天的景色真的太美了！🍂',
    author: {
      nickname: '小明',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=100&h=100&fit=crop'
    },
    reporter: {
      nickname: '用户A',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    reason: '涉嫌广告营销',
    status: 'pending',
    createdAt: '2024-12-20T10:00:00',
    priority: 'normal'
  },
  {
    id: 'report_2',
    type: 'comment',
    content: '这个评论包含不当言论...',
    author: {
      nickname: '用户B',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    reporter: {
      nickname: '用户C',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop'
    },
    reason: '人身攻击',
    status: 'pending',
    createdAt: '2024-12-20T09:30:00',
    priority: 'high'
  },
  {
    id: 'report_3',
    type: 'post',
    content: '分享一个赚钱的好方法...',
    author: {
      nickname: '用户D',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop'
    },
    reporter: {
      nickname: '用户E',
      avatar: 'https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=100&h=100&fit=crop'
    },
    reason: '虚假信息',
    status: 'resolved',
    createdAt: '2024-12-19T15:00:00',
    priority: 'high'
  }
]

// 模拟评论数据
const mockComments = [
  {
    id: 'comment_1',
    content: '这个活动真的很棒，推荐大家都来参加！',
    author: {
      nickname: '小红',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop'
    },
    post: '周末摄影外拍活动',
    likes: 23,
    status: 'normal',
    createdAt: '2024-12-20T08:00:00'
  },
  {
    id: 'comment_2',
    content: '有人想一起去吗？可以私聊我',
    author: {
      nickname: '用户F',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop'
    },
    post: '跨年徒步挑战',
    likes: 5,
    status: 'flagged',
    createdAt: '2024-12-19T20:00:00'
  }
]

export default function AdminContentPage() {
  const [activeTab, setActiveTab] = React.useState('reports')
  const [searchQuery, setSearchQuery] = React.useState('')

  // 过滤举报
  const filteredReports = mockReports.filter(report => 
    report.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.author.nickname.toLowerCase().includes(searchQuery.toLowerCase()) ||
    report.reason.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // 过滤评论
  const filteredComments = mockComments.filter(comment =>
    comment.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
    comment.author.nickname.toLowerCase().includes(searchQuery.toLowerCase())
  )

  // 统计数据
  const stats = {
    pendingReports: mockReports.filter(r => r.status === 'pending').length,
    highPriority: mockReports.filter(r => r.priority === 'high' && r.status === 'pending').length,
    flaggedComments: mockComments.filter(c => c.status === 'flagged').length,
    resolvedToday: 12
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
            <h1 className="text-xl font-bold text-gray-900">内容审核</h1>
          </div>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-4 sm:p-6 lg:p-8">
        {/* 统计卡片 */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <StatCard 
            label="待处理举报" 
            value={stats.pendingReports} 
            color="bg-amber-50" 
            textColor="text-amber-600"
            icon={<Flag className="w-5 h-5" />}
          />
          <StatCard 
            label="高优先级" 
            value={stats.highPriority} 
            color="bg-red-50" 
            textColor="text-red-600"
            icon={<AlertTriangle className="w-5 h-5" />}
          />
          <StatCard 
            label="标记评论" 
            value={stats.flaggedComments} 
            color="bg-orange-50" 
            textColor="text-orange-600"
            icon={<MessageSquare className="w-5 h-5" />}
          />
          <StatCard 
            label="今日处理" 
            value={stats.resolvedToday} 
            color="bg-emerald-50" 
            textColor="text-emerald-600"
            icon={<CheckCircle2 className="w-5 h-5" />}
          />
        </div>

        {/* 搜索 */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-4 mb-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              type="text"
              placeholder="搜索内容、用户、举报原因..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-50 border-0 rounded-xl"
            />
          </div>
        </div>

        {/* Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white/80 border border-gray-200/80 p-1 rounded-xl mb-6">
            <TabsTrigger 
              value="reports"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-spark-primary data-[state=active]:to-spark-accent data-[state=active]:text-white"
            >
              <Flag className="w-4 h-4 mr-2" />
              举报管理
              {stats.pendingReports > 0 && (
                <Badge className="ml-2 bg-red-500 text-white border-0">{stats.pendingReports}</Badge>
              )}
            </TabsTrigger>
            <TabsTrigger 
              value="comments"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-spark-primary data-[state=active]:to-spark-accent data-[state=active]:text-white"
            >
              <MessageSquare className="w-4 h-4 mr-2" />
              评论管理
            </TabsTrigger>
          </TabsList>

          <TabsContent value="reports" className="mt-0">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">举报列表</h3>
                <span className="text-sm text-gray-500">共 {filteredReports.length} 条</span>
              </div>
              <div className="divide-y divide-gray-100">
                {filteredReports.length > 0 ? (
                  filteredReports.map((report, index) => (
                    <ReportItem key={report.id} report={report} index={index} />
                  ))
                ) : (
                  <div className="px-6 py-12 text-center">
                    <CheckCircle2 className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">暂无待处理的举报</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="comments" className="mt-0">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 overflow-hidden">
              <div className="px-6 py-4 border-b border-gray-100 flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">评论列表</h3>
                <span className="text-sm text-gray-500">共 {filteredComments.length} 条</span>
              </div>
              <div className="divide-y divide-gray-100">
                {filteredComments.length > 0 ? (
                  filteredComments.map((comment, index) => (
                    <CommentItem key={comment.id} comment={comment} index={index} />
                  ))
                ) : (
                  <div className="px-6 py-12 text-center">
                    <MessageSquare className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-500">暂无评论</p>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

// 统计卡片
function StatCard({ 
  label, 
  value, 
  color,
  textColor,
  icon
}: { 
  label: string
  value: number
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
      <span className={cn("text-2xl font-bold", textColor)}>{value}</span>
    </motion.div>
  )
}

// 举报项
function ReportItem({ report, index }: { report: typeof mockReports[0]; index: number }) {
  const isPending = report.status === 'pending'
  const isHighPriority = report.priority === 'high'

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="px-6 py-4 hover:bg-gradient-to-r hover:from-spark-primary/5 hover:to-transparent transition-all duration-300 group"
    >
      <div className="flex items-start gap-4">
        <Avatar className="w-10 h-10">
          <AvatarImage src={report.author.avatar} />
          <AvatarFallback>{report.author.nickname[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-gray-900">{report.author.nickname}</span>
            <span className="text-gray-400">·</span>
            <span className="text-xs text-gray-400">{report.type === 'post' ? '动态' : '评论'}</span>
            {isHighPriority && (
              <Badge className="bg-red-100 text-red-700 border-0 text-xs">
                <AlertTriangle className="w-3 h-3 mr-1" />
                高优先级
              </Badge>
            )}
            <Badge className={cn(
              "text-xs border-0",
              isPending ? "bg-amber-100 text-amber-700" : "bg-emerald-100 text-emerald-700"
            )}>
              {isPending ? '待处理' : '已处理'}
            </Badge>
          </div>
          <p className="text-sm text-gray-600 mb-2 line-clamp-2">{report.content}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Flag className="w-3 h-3" />
              举报原因：{report.reason}
            </span>
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {new Date(report.createdAt).toLocaleString('zh-CN')}
            </span>
          </div>
        </div>
        {isPending && (
          <div className="flex items-center gap-2">
            <Button size="sm" variant="outline" className="rounded-full text-emerald-600 border-emerald-200 hover:bg-emerald-50">
              <CheckCircle2 className="w-4 h-4 mr-1" />
              通过
            </Button>
            <Button size="sm" variant="outline" className="rounded-full text-red-600 border-red-200 hover:bg-red-50">
              <XCircle className="w-4 h-4 mr-1" />
              删除
            </Button>
            <Button size="sm" variant="ghost" className="rounded-full">
              <Eye className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
    </motion.div>
  )
}

// 评论项
function CommentItem({ comment, index }: { comment: typeof mockComments[0]; index: number }) {
  const isFlagged = comment.status === 'flagged'

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: index * 0.05, ease: easeOutExpo }}
      className="px-6 py-4 hover:bg-gradient-to-r hover:from-spark-primary/5 hover:to-transparent transition-all duration-300 group"
    >
      <div className="flex items-start gap-4">
        <Avatar className="w-10 h-10">
          <AvatarImage src={comment.author.avatar} />
          <AvatarFallback>{comment.author.nickname[0]}</AvatarFallback>
        </Avatar>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className="font-medium text-gray-900">{comment.author.nickname}</span>
            {isFlagged && (
              <Badge className="bg-orange-100 text-orange-700 border-0 text-xs">
                <Flag className="w-3 h-3 mr-1" />
                被标记
              </Badge>
            )}
          </div>
          <p className="text-sm text-gray-600 mb-2">{comment.content}</p>
          <div className="flex items-center gap-4 text-xs text-gray-400">
            <span>来自：{comment.post}</span>
            <span>{comment.likes} 赞</span>
            <span>{new Date(comment.createdAt).toLocaleString('zh-CN')}</span>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button size="sm" variant="ghost" className="rounded-full">
            <Eye className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" className="rounded-full text-red-600 hover:text-red-700 hover:bg-red-50">
            <XCircle className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
