"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { 
  Search, 
  TrendingUp, 
  Compass, 
  Hash, 
  Users, 
  Calendar,
  Sparkles,
  Flame,
  Zap
} from "lucide-react";
import { Navbar } from "@/components/social/navbar";
import { FeedCard } from "@/components/social/feed-card";
import { CircleCard } from "@/components/social/circle-card";
import { ActivityCard } from "@/components/social/activity-card";
import { mockPosts, mockCircles, mockActivities, interestTags } from "@/lib/data/social-data";

const exploreTabs = [
  { id: "recommended", label: "推荐", icon: Sparkles },
  { id: "trending", label: "热门", icon: Flame },
  { id: "latest", label: "最新", icon: Zap },
];

const trendingTopics = [
  { id: 1, tag: "#冬日摄影大赛", posts: 12580, trending: true },
  { id: 2, tag: "#周末去哪儿", posts: 8920, trending: true },
  { id: 3, tag: "#咖啡探店", posts: 6750, trending: false },
  { id: 4, tag: "#户外徒步", posts: 5430, trending: true },
  { id: 5, tag: "#美食分享", posts: 4890, trending: false },
  { id: 6, tag: "#读书心得", posts: 3650, trending: false },
  { id: 7, tag: "#音乐推荐", posts: 2980, trending: true },
  { id: 8, tag: "#宠物日常", posts: 2340, trending: false },
];

// 预设字体大小，避免 hydration 不匹配
const tagFontSizes = ["0.75rem", "0.8rem", "0.85rem", "0.9rem", "0.95rem", "1rem"];

export default function ExplorePage() {
  const [activeTab, setActiveTab] = useState("recommended");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("全部");

  const categories = ["全部", "摄影", "美食", "旅行", "户外", "音乐", "艺术", "科技"];

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-spark-accent/5 via-spark-primary/5 to-spark-secondary/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-spark-accent/10 rounded-full mb-6">
              <Compass className="w-4 h-4 text-spark-accent" />
              <span className="text-sm font-medium text-spark-accent">探索无限可能</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              发现你的<span className="text-gradient-cool">兴趣世界</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto mb-8">
              探索热门话题、发现精彩内容、结识志同道合的朋友
            </p>

            {/* 搜索框 */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索话题、用户、圈子..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-spark-accent/20"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 热门话题 */}
      <section className="py-8 px-4 sm:px-6 lg:px-8 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-5 h-5 text-spark-primary" />
            <h2 className="text-lg font-bold text-gray-900">热门话题</h2>
          </div>
          <div className="flex flex-wrap gap-3">
            {trendingTopics.map((topic, index) => (
              <motion.button
                key={topic.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  topic.trending
                    ? "bg-gradient-hot text-white"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                <Hash className="w-3.5 h-3.5" />
                {topic.tag.replace("#", "")}
                <span className="text-xs opacity-80">
                  {(topic.posts / 1000).toFixed(1)}k
                </span>
                {topic.trending && (
                  <Flame className="w-3.5 h-3.5" />
                )}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* 分类筛选 */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {exploreTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <motion.button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-spark-accent text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    {tab.label}
                  </motion.button>
                );
              })}
            </div>

            <div className="hidden sm:flex items-center gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-3 py-1.5 rounded-full text-sm font-medium transition-colors ${
                    selectedCategory === category
                      ? "bg-spark-primary text-white"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 探索内容 */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 主内容区 */}
            <div className="lg:col-span-2 space-y-8">
              {/* 精选动态 */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">
                    {activeTab === "recommended" && "为你推荐"}
                    {activeTab === "trending" && "热门内容"}
                    {activeTab === "latest" && "最新发布"}
                  </h2>
                  <button className="text-spark-accent text-sm font-medium">查看更多</button>
                </div>
                <div className="space-y-6">
                  {mockPosts.map((post, index) => (
                    <motion.div
                      key={post.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <FeedCard post={post} />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 热门圈子 */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Users className="w-5 h-5 text-spark-primary" />
                    <h2 className="text-xl font-bold text-gray-900">热门圈子</h2>
                  </div>
                  <button className="text-spark-primary text-sm font-medium">查看全部</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mockCircles.slice(0, 4).map((circle, index) => (
                    <motion.div
                      key={circle.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <CircleCard circle={circle} variant="compact" />
                    </motion.div>
                  ))}
                </div>
              </div>

              {/* 精彩活动 */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-spark-secondary" />
                    <h2 className="text-xl font-bold text-gray-900">精彩活动</h2>
                  </div>
                  <button className="text-spark-secondary text-sm font-medium">查看全部</button>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {mockActivities.map((activity, index) => (
                    <motion.div
                      key={activity.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <ActivityCard activity={activity} variant="compact" />
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            {/* 侧边栏 */}
            <div className="hidden lg:block space-y-6">
              {/* 兴趣分类 */}
              <div className="bg-white rounded-2xl shadow-spark p-6">
                <h3 className="font-bold text-gray-900 mb-4">探索分类</h3>
                <div className="grid grid-cols-2 gap-3">
                  {interestTags.slice(0, 8).map((tag, index) => (
                    <motion.button
                      key={tag}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="flex items-center gap-2 p-3 rounded-xl bg-gray-50 hover:bg-spark-primary/5 hover:text-spark-primary transition-colors text-left"
                    >
                      <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-bold ${
                        index % 4 === 0 ? "bg-gradient-hot" :
                        index % 4 === 1 ? "bg-gradient-cool" :
                        index % 4 === 2 ? "bg-gradient-neon" :
                        "bg-gradient-sunset"
                      }`}>
                        {tag[0]}
                      </div>
                      <span className="text-sm font-medium">{tag}</span>
                    </motion.button>
                  ))}
                </div>
              </div>

              {/* 推荐用户 */}
              <div className="bg-white rounded-2xl shadow-spark p-6">
                <h3 className="font-bold text-gray-900 mb-4">推荐关注</h3>
                <div className="space-y-4">
                  {mockPosts.slice(0, 4).map((post, index) => (
                    <div key={post.author.id} className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white text-sm font-bold ${
                        index % 3 === 0 ? "bg-gradient-hot" :
                        index % 3 === 1 ? "bg-gradient-cool" :
                        "bg-gradient-neon"
                      }`}>
                        {post.author.name[0]}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-gray-900 truncate">{post.author.name}</p>
                        <p className="text-xs text-gray-500 truncate">{post.author.bio}</p>
                      </div>
                      <button className="px-3 py-1 text-xs font-medium text-spark-primary bg-spark-primary/10 rounded-full hover:bg-spark-primary/20 transition-colors">
                        关注
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* 今日推荐 */}
              <div className="bg-gradient-hot rounded-2xl p-6 text-white">
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="w-5 h-5" />
                  <h3 className="font-bold">今日推荐</h3>
                </div>
                <p className="text-white/80 text-sm mb-4">
                  发现更多有趣的内容和志同道合的朋友
                </p>
                <button className="w-full py-2.5 bg-white text-spark-primary rounded-xl font-medium text-sm hover:bg-white/90 transition-colors">
                  开始探索
                </button>
              </div>

              {/* 热门标签云 */}
              <div className="bg-white rounded-2xl shadow-spark p-6">
                <h3 className="font-bold text-gray-900 mb-4">热门标签</h3>
                <div className="flex flex-wrap gap-2">
                  {interestTags.map((tag, index) => (
                    <span
                      key={tag}
                      className="px-3 py-1.5 bg-gray-100 text-gray-600 rounded-full text-xs font-medium hover:bg-spark-primary/10 hover:text-spark-primary cursor-pointer transition-colors"
                      style={{ fontSize: tagFontSizes[index % tagFontSizes.length] }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 底部占位 */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
