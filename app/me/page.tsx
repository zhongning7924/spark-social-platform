"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { 
  MapPin, 
  Link2, 
  Calendar, 
  Edit3, 
  Settings,
  Grid,
  Heart,
  Bookmark,
  Users,
  Image as ImageIcon
} from "lucide-react";
import Image from "next/image";
import { Navbar } from "@/components/social/navbar";
import { FeedCard } from "@/components/social/feed-card";
import { CircleCard } from "@/components/social/circle-card";
import { ActivityCard } from "@/components/social/activity-card";
import { mockUsers, mockPosts, mockCircles, mockActivities } from "@/lib/data/social-data";

// 格式化日期，避免 hydration 不匹配
function formatJoinDate(dateString: string): string {
  const date = new Date(dateString);
  return `${date.getFullYear()}年${date.getMonth() + 1}月`;
}

// 格式化数字，避免 hydration 不匹配
function formatNumber(num: number): string {
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
}

const tabs = [
  { id: "posts", label: "动态", icon: Grid },
  { id: "likes", label: "喜欢", icon: Heart },
  { id: "saved", label: "收藏", icon: Bookmark },
  { id: "circles", label: "圈子", icon: Users },
  { id: "activities", label: "活动", icon: Calendar },
];

export default function ProfilePage() {
  const [activeTab, setActiveTab] = useState("posts");
  const user = mockUsers[0]; // 当前用户

  const userPosts = mockPosts.filter((post) => post.author.id === user.id);
  const userCircles = mockCircles.filter((circle) => circle.isJoined);
  const userActivities = mockActivities.filter((activity) => activity.isJoined);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* 封面图 */}
      <div className="relative h-64 sm:h-80">
        <Image
          src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop"
          alt="Cover"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
      </div>

      {/* 个人信息 */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-20 mb-8">
          <div className="flex flex-col sm:flex-row items-start sm:items-end gap-6">
            {/* 头像 */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="relative"
            >
              <div className="w-32 h-32 sm:w-40 sm:h-40 rounded-3xl overflow-hidden border-4 border-white shadow-xl">
                <Image
                  src={user.avatar}
                  alt={user.name}
                  fill
                  className="object-cover"
                />
              </div>
              {user.isVerified && (
                <div className="absolute -bottom-2 -right-2 w-8 h-8 bg-spark-primary rounded-full flex items-center justify-center border-4 border-white">
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
              )}
            </motion.div>

            {/* 用户信息 */}
            <div className="flex-1 min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">{user.name}</h1>
                  <p className="text-gray-500 mt-1">@{user.name.toLowerCase()}</p>
                </div>
                
                {/* 操作按钮 */}
                <div className="flex items-center gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="px-6 py-2.5 bg-gradient-hot text-white rounded-full font-medium flex items-center gap-2"
                  >
                    <Edit3 className="w-4 h-4" />
                    编辑资料
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="p-2.5 bg-white border border-gray-200 rounded-full hover:bg-gray-50 transition-colors"
                  >
                    <Settings className="w-5 h-5 text-gray-600" />
                  </motion.button>
                </div>
              </div>

              {/* Bio */}
              <p className="text-gray-700 mt-4 max-w-2xl">{user.bio}</p>

              {/* 元信息 */}
              <div className="flex flex-wrap items-center gap-4 mt-4 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {user.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Link2 className="w-4 h-4" />
                  <a href="#" className="text-spark-primary hover:underline">个人主页</a>
                </span>
                <span className="flex items-center gap-1.5">
                  <Calendar className="w-4 h-4" />
                  加入于 {formatJoinDate(user.joinedAt)}
                </span>
              </div>

              {/* 统计 */}
              <div className="flex items-center gap-8 mt-6">
                <div className="text-center">
                  <span className="block text-2xl font-bold text-gray-900">{user.posts}</span>
                  <span className="text-sm text-gray-500">动态</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold text-gray-900">{formatNumber(user.followers)}</span>
                  <span className="text-sm text-gray-500">粉丝</span>
                </div>
                <div className="text-center">
                  <span className="block text-2xl font-bold text-gray-900">{user.following}</span>
                  <span className="text-sm text-gray-500">关注</span>
                </div>
              </div>

              {/* 兴趣标签 */}
              <div className="flex flex-wrap gap-2 mt-6">
                {user.interests.map((interest) => (
                  <span
                    key={interest}
                    className="px-3 py-1.5 bg-spark-primary/10 text-spark-primary rounded-full text-sm font-medium"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 标签页 */}
      <div className="sticky top-16 z-40 bg-white border-t border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-1 overflow-x-auto scrollbar-hide">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors relative whitespace-nowrap ${
                    isActive ? "text-spark-primary" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                  {isActive && (
                    <motion.div
                      layoutId="profileTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-spark-primary rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 内容区域 */}
      <div className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === "posts" && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                {userPosts.length > 0 ? (
                  userPosts.map((post) => <FeedCard key={post.id} post={post} />)
                ) : (
                  <div className="text-center py-16">
                    <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                      <ImageIcon className="w-8 h-8 text-gray-400" />
                    </div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">还没有发布动态</h3>
                    <p className="text-gray-500 mb-6">分享你的生活点滴，记录美好瞬间</p>
                    <button className="px-6 py-2 bg-spark-primary text-white rounded-full font-medium">
                      发布第一条动态
                    </button>
                  </div>
                )}
              </div>

              {/* 侧边栏 */}
              <div className="hidden lg:block space-y-6">
                {/* 我的圈子 */}
                <div className="bg-white rounded-2xl shadow-spark p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">我的圈子</h3>
                    <button className="text-spark-primary text-sm">查看全部</button>
                  </div>
                  <div className="space-y-3">
                    {userCircles.slice(0, 3).map((circle) => (
                      <CircleCard key={circle.id} circle={circle} variant="compact" />
                    ))}
                  </div>
                </div>

                {/* 即将参加的活动 */}
                <div className="bg-white rounded-2xl shadow-spark p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-gray-900">即将参加</h3>
                    <button className="text-spark-primary text-sm">查看全部</button>
                  </div>
                  <div className="space-y-4">
                    {userActivities.slice(0, 2).map((activity) => (
                      <ActivityCard key={activity.id} activity={activity} variant="compact" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "likes" && (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <Heart className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">还没有喜欢的内容</h3>
              <p className="text-gray-500">浏览动态，发现感兴趣的内容</p>
            </div>
          )}

          {activeTab === "saved" && (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                <Bookmark className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">还没有收藏的内容</h3>
              <p className="text-gray-500">收藏喜欢的内容，方便以后查看</p>
            </div>
          )}

          {activeTab === "circles" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {userCircles.map((circle, index) => (
                <motion.div
                  key={circle.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <CircleCard circle={circle} />
                </motion.div>
              ))}
            </div>
          )}

          {activeTab === "activities" && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {userActivities.map((activity, index) => (
                <motion.div
                  key={activity.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <ActivityCard activity={activity} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 底部占位 */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
