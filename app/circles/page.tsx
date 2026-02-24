"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, Plus, TrendingUp, Users, Star, Compass } from "lucide-react";
import { Navbar } from "@/components/social/navbar";
import { CircleCard } from "@/components/social/circle-card";
import { mockCircles, interestTags } from "@/lib/data/social-data";

const categories = [
  { id: "all", label: "全部", icon: Compass },
  { id: "trending", label: "热门", icon: TrendingUp },
  { id: "joined", label: "已加入", icon: Users },
  { id: "recommended", label: "推荐", icon: Star },
];

export default function CirclesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredCircles = mockCircles.filter((circle) => {
    const matchesSearch = circle.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         circle.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesTags = selectedTags.length === 0 || 
                       selectedTags.some((tag) => circle.tags.includes(tag));
    
    if (activeCategory === "joined") return matchesSearch && matchesTags && circle.isJoined;
    if (activeCategory === "trending") return matchesSearch && matchesTags && circle.memberCount > 8000;
    return matchesSearch && matchesTags;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-spark-primary/5 via-spark-secondary/5 to-spark-accent/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              发现你的<span className="text-gradient-hot">兴趣圈子</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto mb-8">
              加入感兴趣的圈子，与志同道合的朋友一起交流分享
            </p>

            {/* 搜索框 */}
            <div className="max-w-2xl mx-auto relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="搜索感兴趣的圈子..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-spark-primary/20"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="absolute right-2 top-1/2 -translate-y-1/2 px-6 py-2 bg-gradient-hot text-white rounded-xl font-medium flex items-center gap-2"
              >
                <Plus className="w-4 h-4" />
                创建圈子
              </motion.button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 分类标签 */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 py-4 overflow-x-auto scrollbar-hide">
            {categories.map((category) => {
              const Icon = category.icon;
              const isActive = activeCategory === category.id;
              return (
                <motion.button
                  key={category.id}
                  onClick={() => setActiveCategory(category.id)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`flex items-center gap-2 px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? "bg-spark-primary text-white"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {category.label}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 兴趣标签筛选 */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap gap-2">
            {interestTags.slice(0, 16).map((tag) => {
              const isSelected = selectedTags.includes(tag);
              return (
                <motion.button
                  key={tag}
                  onClick={() => toggleTag(tag)}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                    isSelected
                      ? "bg-spark-primary text-white"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-spark-primary hover:text-spark-primary"
                  }`}
                >
                  {tag}
                </motion.button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 圈子列表 */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* 已加入的圈子 */}
          {activeCategory !== "joined" && mockCircles.some((c) => c.isJoined) && (
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">我的圈子</h2>
                <button className="text-spark-primary text-sm font-medium">查看全部</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {mockCircles
                  .filter((c) => c.isJoined)
                  .map((circle, index) => (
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
            </div>
          )}

          {/* 推荐圈子 */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {activeCategory === "joined" ? "我的圈子" : "推荐圈子"}
              </h2>
              <span className="text-sm text-gray-500">
                共 {filteredCircles.length} 个圈子
              </span>
            </div>

            {filteredCircles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredCircles.map((circle, index) => (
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
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  <Search className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">没有找到相关圈子</h3>
                <p className="text-gray-500 mb-6">试试其他关键词或标签</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedTags([]);
                  }}
                  className="px-6 py-2 bg-spark-primary text-white rounded-full font-medium hover:bg-spark-primary/90 transition-colors"
                >
                  清除筛选
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 创建圈子 CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-hot p-8 sm:p-12 text-center"
          >
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                没有找到感兴趣的圈子？
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                创建属于你自己的圈子，邀请志同道合的朋友一起交流分享
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-spark-primary rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                创建新圈子
              </motion.button>
            </div>
            
            {/* 装饰元素 */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />
          </motion.div>
        </div>
      </section>

      {/* 底部占位 */}
      <div className="h-20 md:hidden" />
    </div>
  );
}
