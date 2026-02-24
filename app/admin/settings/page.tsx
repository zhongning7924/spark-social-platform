'use client'

import * as React from 'react'
import Link from 'next/link'
import { 
  Settings,
  ArrowLeft,
  Bell,
  Shield,
  CreditCard,
  Mail,
  Globe,
  Save,
  CheckCircle2
} from 'lucide-react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Switch } from '@/components/ui/switch'
import { cn } from '@/lib/utils'

const easeOutExpo = [0.16, 1, 0.3, 1]

export default function AdminSettingsPage() {
  const [activeTab, setActiveTab] = React.useState('general')
  const [saved, setSaved] = React.useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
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
            <h1 className="text-xl font-bold text-gray-900">系统设置</h1>
          </div>
          <Button 
            size="sm" 
            className={cn(
              "gap-2 transition-all",
              saved 
                ? "bg-emerald-500 hover:bg-emerald-600" 
                : "bg-gradient-to-r from-spark-primary to-spark-accent hover:opacity-90"
            )}
            onClick={handleSave}
          >
            {saved ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                已保存
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                保存设置
              </>
            )}
          </Button>
        </div>
      </header>

      {/* 主内容 */}
      <main className="p-4 sm:p-6 lg:p-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="max-w-4xl">
          <TabsList className="bg-white/80 border border-gray-200/80 p-1 rounded-xl mb-6">
            <TabsTrigger 
              value="general"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-spark-primary data-[state=active]:to-spark-accent data-[state=active]:text-white"
            >
              <Settings className="w-4 h-4 mr-2" />
              基础设置
            </TabsTrigger>
            <TabsTrigger 
              value="notifications"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-spark-primary data-[state=active]:to-spark-accent data-[state=active]:text-white"
            >
              <Bell className="w-4 h-4 mr-2" />
              通知设置
            </TabsTrigger>
            <TabsTrigger 
              value="security"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-spark-primary data-[state=active]:to-spark-accent data-[state=active]:text-white"
            >
              <Shield className="w-4 h-4 mr-2" />
              安全设置
            </TabsTrigger>
            <TabsTrigger 
              value="payment"
              className="rounded-lg data-[state=active]:bg-gradient-to-r data-[state=active]:from-spark-primary data-[state=active]:to-spark-accent data-[state=active]:text-white"
            >
              <CreditCard className="w-4 h-4 mr-2" />
              支付设置
            </TabsTrigger>
          </TabsList>

          <TabsContent value="general" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">基础设置</h3>
              <div className="space-y-6">
                <SettingItem
                  label="平台名称"
                  description="显示在网站标题和导航栏中的名称"
                >
                  <Input defaultValue="Spark" className="max-w-xs" />
                </SettingItem>

                <SettingItem
                  label="平台Logo"
                  description="建议尺寸 200x200px，支持 PNG、JPG 格式"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-spark-primary to-spark-accent flex items-center justify-center text-white font-bold text-xl">
                      S
                    </div>
                    <Button variant="outline" size="sm">更换Logo</Button>
                  </div>
                </SettingItem>

                <SettingItem
                  label="平台描述"
                  description="用于SEO和分享时的描述"
                >
                  <textarea 
                    className="w-full max-w-lg px-3 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20 resize-none"
                    rows={3}
                    defaultValue="Spark - 点燃兴趣，连接灵魂。发现志同道合的朋友，分享精彩生活。"
                  />
                </SettingItem>

                <SettingItem
                  label="客服邮箱"
                  description="用户联系客服时使用的邮箱地址"
                >
                  <Input defaultValue="support@spark.com" className="max-w-xs" />
                </SettingItem>

                <SettingItem
                  label="ICP备案号"
                  description="网站备案号，显示在页面底部"
                >
                  <Input defaultValue="京ICP备12345678号" className="max-w-xs" />
                </SettingItem>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="notifications" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">通知设置</h3>
              <div className="space-y-6">
                <ToggleSettingItem
                  label="新用户注册通知"
                  description="有新用户注册时发送邮件通知管理员"
                  defaultChecked={true}
                />

                <ToggleSettingItem
                  label="活动报名通知"
                  description="有用户报名活动时通知主理人"
                  defaultChecked={true}
                />

                <ToggleSettingItem
                  label="举报通知"
                  description="有内容被举报时立即通知"
                  defaultChecked={true}
                />

                <ToggleSettingItem
                  label="系统公告"
                  description="向所有用户发送系统公告邮件"
                  defaultChecked={false}
                />

                <SettingItem
                  label="邮件服务器"
                  description="配置SMTP服务器用于发送邮件"
                >
                  <div className="space-y-3 max-w-lg">
                    <Input placeholder="SMTP服务器地址" defaultValue="smtp.spark.com" />
                    <Input placeholder="端口" defaultValue="587" />
                    <Input placeholder="发件人邮箱" defaultValue="noreply@spark.com" />
                  </div>
                </SettingItem>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="security" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">安全设置</h3>
              <div className="space-y-6">
                <ToggleSettingItem
                  label="开启登录验证"
                  description="管理员登录时需要二次验证"
                  defaultChecked={true}
                />

                <ToggleSettingItem
                  label="IP白名单"
                  description="仅允许特定IP访问管理后台"
                  defaultChecked={false}
                />

                <SettingItem
                  label="登录失败限制"
                  description="连续登录失败多少次后锁定账户"
                >
                  <Input defaultValue="5" className="max-w-xs" />
                </SettingItem>

                <SettingItem
                  label="会话超时时间"
                  description="管理员多久无操作后自动退出（分钟）"
                >
                  <Input defaultValue="30" className="max-w-xs" />
                </SettingItem>

                <SettingItem
                  label="密码强度要求"
                  description="用户密码最小长度要求"
                >
                  <select className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20">
                    <option>8位以上</option>
                    <option>10位以上</option>
                    <option>12位以上</option>
                  </select>
                </SettingItem>
              </div>
            </motion.div>
          </TabsContent>

          <TabsContent value="payment" className="mt-0">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-200/80 shadow-lg shadow-gray-200/30 p-6"
            >
              <h3 className="font-semibold text-gray-900 mb-6">支付设置</h3>
              <div className="space-y-6">
                <ToggleSettingItem
                  label="启用支付宝"
                  description="允许用户使用支付宝支付"
                  defaultChecked={true}
                />

                <ToggleSettingItem
                  label="启用微信支付"
                  description="允许用户使用微信支付"
                  defaultChecked={true}
                />

                <SettingItem
                  label="平台服务费"
                  description="每笔交易收取的服务费比例（%）"
                >
                  <Input defaultValue="5" className="max-w-xs" />
                </SettingItem>

                <SettingItem
                  label="最低提现金额"
                  description="主理人提现的最低金额要求（元）"
                >
                  <Input defaultValue="100" className="max-w-xs" />
                </SettingItem>

                <SettingItem
                  label="结算周期"
                  description="活动结束多久后结算给主理人（天）"
                >
                  <select className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20">
                    <option>T+1</option>
                    <option>T+3</option>
                    <option>T+7</option>
                    <option>T+14</option>
                  </select>
                </SettingItem>

                <SettingItem
                  label="退款政策"
                  description="活动开始前多久可以全额退款"
                >
                  <select className="px-4 py-2 bg-gray-50 border-0 rounded-xl text-sm focus:ring-2 focus:ring-spark-primary/20">
                    <option>活动开始前48小时</option>
                    <option>活动开始前24小时</option>
                    <option>活动开始前72小时</option>
                  </select>
                </SettingItem>
              </div>
            </motion.div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  )
}

// 设置项组件
function SettingItem({ 
  label, 
  description, 
  children 
}: { 
  label: string
  description: string
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-gray-100 last:border-0 last:pb-0">
      <div className="flex-1">
        <label className="font-medium text-gray-900">{label}</label>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
      <div className="sm:w-64">
        {children}
      </div>
    </div>
  )
}

// 开关设置项组件
function ToggleSettingItem({ 
  label, 
  description, 
  defaultChecked = false 
}: { 
  label: string
  description: string
  defaultChecked?: boolean
}) {
  const [checked, setChecked] = React.useState(defaultChecked)

  return (
    <div className="flex items-center justify-between pb-6 border-b border-gray-100 last:border-0 last:pb-0">
      <div>
        <label className="font-medium text-gray-900">{label}</label>
        <p className="text-sm text-gray-500 mt-1">{description}</p>
      </div>
      <Switch 
        checked={checked} 
        onCheckedChange={setChecked}
        className="data-[state=checked]:bg-spark-primary"
      />
    </div>
  )
}
