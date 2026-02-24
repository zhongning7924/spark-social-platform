"use client";

import { motion } from "framer-motion";
import { Sparkles, TrendingUp, Users, Zap } from "lucide-react";
import { Navbar } from "@/components/social/navbar";
import { FeedCard } from "@/components/social/feed-card";
import { CircleCard } from "@/components/social/circle-card";
import { mockPosts, mockCircles, interestTags } from "@/lib/data/social-data";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      
      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-spark-primary/10 rounded-full mb-6">
              <Sparkles className="w-4 h-4 text-spark-primary" />
              <span className="text-sm font-medium text-spark-primary">发现精彩生活</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6">
              <span className="text-gradient-hot">点燃兴趣</span>
              <span className="text-gray-900">，</span>
              <span className="text-gradient-cool">连接灵魂</span>
            </h1>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-8">
              每一个兴趣都是火花，每一次连接都是燃烧。加入 Spark，发现志同道合的朋友，分享精彩生活。
            </p>
            
            {/* 兴趣标签 */}
            <div className="flex flex-wrap justify-center gap-2 max-w-3xl mx-auto">
              {interestTags.slice(0, 12).map((tag, index) => (
                <motion.button
                  key={tag}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-4 py-2 bg-white rounded-full text-sm font-medium text-gray-700 shadow-sm hover:shadow-md hover:text-spark-primary transition-all"
                >
                  {tag}
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 推荐圈子 */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-cool flex items-center justify-center">
                <Users className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">热门圈子</h2>
                <p className="text-sm text-gray-500">发现志同道合的伙伴</p>
              </div>
            </div>
            <motion.button
              whileHover={{ x: 4 }}
              className="text-spark-primary font-medium text-sm flex items-center gap-1"
            >
              查看全部
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </motion.button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockCircles.slice(0, 3).map((circle, index) => (
              <motion.div
                key={circle.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <CircleCard circle={circle} variant="featured" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 主要内容区 */}
      <section className="py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-hot flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-900">热门动态</h2>
                <p className="text-sm text-gray-500">看看大家都在分享什么</p>
              </div>
            </div>
            
            {/* 筛选标签 */}
            <div className="hidden sm:flex items-center gap-2">
              {["全部", "摄影", "美食", "户外", "音乐"].map((tab, index) => (
                <button
                  key={tab}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    index === 0
                      ? "bg-spark-primary text-white"
                      : "bg-white text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* 动态流 */}
            <div className="lg:col-span-2 space-y-6">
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

            {/* 侧边栏 */}
            <div className="hidden lg:block space-y-6">
              {/* 推荐关注 */}
              <div className="bg-white rounded-2xl shadow-spark p-6">
                <h3 className="font-bold text-gray-900 mb-4">推荐关注</h3>
                <div className="space-y-4">
                  {mockPosts.slice(0, 3).map((post) => (
                    <div key={post.author.id} className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-cool flex items-center justify-center">
                        <span className="text-white text-sm font-medium">
                          {post.author.name[0]}
                        </span>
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

              {/* 热门话题 */}
              <div className="bg-white rounded-2xl shadow-spark p-6">
                <h3 className="font-bold text-gray-900 mb-4">热门话题</h3>
                <div className="space-y-3">
                  {[
                    { topic: "#冬日摄影大赛", count: "8" },
                    { topic: "#周末去哪儿", count: "6" },
                    { topic: "#咖啡探店", count: "9" },
                    { topic: "#户外徒步", count: "5" },
                    { topic: "#读书分享", count: "7" },
                  ].map((item, index) => (
                    <div
                      key={item.topic}
                      className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-spark-primary">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        <span className="text-sm text-gray-700">{item.topic}</span>
                      </div>
                      <span className="text-xs text-gray-400">{item.count}k 讨论</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 即将开始的活动 */}
              <div className="bg-white rounded-2xl shadow-spark p-6">
                <h3 className="font-bold text-gray-900 mb-4">即将开始</h3>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl bg-gradient-hot flex items-center justify-center flex-shrink-0">
                      <Zap className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">周末摄影外拍</h4>
                      <p className="text-xs text-gray-500 mt-1">12月28日 · 北京</p>
                      <p className="text-xs text-spark-primary mt-1">20人已报名</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="w-16 h-16 rounded-xl bg-gradient-cool flex items-center justify-center flex-shrink-0">
                      <Users className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 text-sm">咖啡品鉴会</h4>
                      <p className="text-xs text-gray-500 mt-1">12月25日 · 上海</p>
                      <p className="text-xs text-spark-primary mt-1">15人已报名</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 底部占位（移动端导航栏） */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
