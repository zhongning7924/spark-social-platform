"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Search, MapPin, Calendar, Filter, Plus } from "lucide-react";
import { Navbar } from "@/components/social/navbar";
import { ActivityCard } from "@/components/social/activity-card";
import { mockActivities, interestTags } from "@/lib/data/social-data";

const categories = [
  { id: "all", label: "全部活动" },
  { id: "upcoming", label: "即将开始" },
  { id: "joined", label: "我的活动" },
  { id: "free", label: "免费活动" },
];

const cities = ["全部城市", "北京", "上海", "深圳", "广州", "杭州", "成都"];

export default function ActivitiesPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [selectedCity, setSelectedCity] = useState("全部城市");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const filteredActivities = mockActivities.filter((activity) => {
    const matchesSearch = activity.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         activity.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCity = selectedCity === "全部城市" || activity.location.includes(selectedCity);
    const matchesTags = selectedTags.length === 0 || 
                       selectedTags.some((tag) => activity.tags.includes(tag));
    
    if (activeCategory === "upcoming") return matchesSearch && matchesCity && matchesTags && activity.status === "upcoming";
    if (activeCategory === "joined") return matchesSearch && matchesCity && matchesTags && activity.isJoined;
    if (activeCategory === "free") return matchesSearch && matchesCity && matchesTags && activity.price === 0;
    return matchesSearch && matchesCity && matchesTags;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 pb-8 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-spark-secondary/5 via-spark-primary/5 to-spark-accent/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
              发现精彩<span className="text-gradient-cool">活动</span>
            </h1>
            <p className="text-gray-600 max-w-xl mx-auto mb-8">
              参加感兴趣的活动，结识志同道合的朋友，让生活更加精彩
            </p>

            {/* 搜索和城市选择 */}
            <div className="max-w-3xl mx-auto flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <input
                  type="text"
                  placeholder="搜索活动..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-4 bg-white rounded-2xl shadow-lg text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-spark-primary/20"
                />
              </div>
              <div className="relative">
                <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                <select
                  value={selectedCity}
                  onChange={(e) => setSelectedCity(e.target.value)}
                  className="w-full sm:w-48 pl-12 pr-8 py-4 bg-white rounded-2xl shadow-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-spark-primary/20 appearance-none cursor-pointer"
                >
                  {cities.map((city) => (
                    <option key={city} value={city}>{city}</option>
                  ))}
                </select>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 分类标签 */}
      <section className="sticky top-16 z-40 bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between py-4">
            <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide">
              {categories.map((category) => {
                const isActive = activeCategory === category.id;
                return (
                  <motion.button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`px-5 py-2.5 rounded-full font-medium whitespace-nowrap transition-colors ${
                      isActive
                        ? "bg-spark-primary text-white"
                        : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                    }`}
                  >
                    {category.label}
                  </motion.button>
                );
              })}
            </div>

            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex items-center gap-2 px-5 py-2.5 bg-gradient-hot text-white rounded-full font-medium"
            >
              <Plus className="w-4 h-4" />
              发布活动
            </motion.button>
          </div>
        </div>
      </section>

      {/* 兴趣标签筛选 */}
      <section className="py-6 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center gap-2 mb-4">
            <Filter className="w-4 h-4 text-gray-400" />
            <span className="text-sm text-gray-500">筛选标签</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {interestTags.slice(0, 12).map((tag) => {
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

      {/* 活动列表 */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* 精选活动 */}
          {activeCategory === "all" && filteredActivities.length > 0 && (
            <div className="mb-12">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">精选活动</h2>
                <button className="text-spark-primary text-sm font-medium">查看全部</button>
              </div>
              <ActivityCard activity={filteredActivities[0]} variant="featured" />
            </div>
          )}

          {/* 活动网格 */}
          <div>
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">
                {activeCategory === "all" ? "全部活动" : 
                 activeCategory === "upcoming" ? "即将开始" :
                 activeCategory === "joined" ? "我的活动" : "免费活动"}
              </h2>
              <span className="text-sm text-gray-500">
                共 {filteredActivities.length} 个活动
              </span>
            </div>

            {filteredActivities.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredActivities.map((activity, index) => (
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
            ) : (
              <div className="text-center py-16">
                <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gray-100 flex items-center justify-center">
                  <Calendar className="w-8 h-8 text-gray-400" />
                </div>
                <h3 className="text-lg font-medium text-gray-900 mb-2">没有找到相关活动</h3>
                <p className="text-gray-500 mb-6">试试其他关键词或筛选条件</p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCity("全部城市");
                    setSelectedTags([]);
                    setActiveCategory("all");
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

      {/* 创建活动 CTA */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-cool p-8 sm:p-12 text-center"
          >
            <div className="relative z-10">
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                有想法？来组织活动吧！
              </h2>
              <p className="text-white/80 mb-8 max-w-lg mx-auto">
                无论是摄影外拍、咖啡品鉴还是户外徒步，都可以在这里找到志同道合的伙伴
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-4 bg-white text-spark-accent rounded-2xl font-bold text-lg shadow-lg hover:shadow-xl transition-shadow"
              >
                发布活动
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
