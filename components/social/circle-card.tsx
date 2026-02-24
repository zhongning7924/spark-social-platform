"use client";

import { motion } from "framer-motion";
import { Users, FileText, Check, Plus } from "lucide-react";
import Image from "next/image";
import { Circle } from "@/lib/data/social-data";

interface CircleCardProps {
  circle: Circle;
  variant?: "default" | "compact" | "featured";
}

export function CircleCard({ circle, variant = "default" }: CircleCardProps) {
  if (variant === "compact") {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        className="flex items-center gap-3 p-3 bg-white rounded-xl shadow-sm hover:shadow-md transition-all cursor-pointer"
      >
        <div className="relative w-12 h-12 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={circle.avatar}
            alt={circle.name}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-gray-900 truncate">{circle.name}</h4>
          <p className="text-xs text-gray-500">{circle.memberCount.toLocaleString()} 成员</p>
        </div>
        {circle.isJoined ? (
          <div className="w-8 h-8 rounded-full bg-spark-success/10 flex items-center justify-center">
            <Check className="w-4 h-4 text-spark-success" />
          </div>
        ) : (
          <motion.button
            whileTap={{ scale: 0.9 }}
            className="w-8 h-8 rounded-full bg-spark-primary/10 flex items-center justify-center hover:bg-spark-primary/20 transition-colors"
          >
            <Plus className="w-4 h-4 text-spark-primary" />
          </motion.button>
        )}
      </motion.div>
    );
  }

  if (variant === "featured") {
    return (
      <motion.div
        whileHover={{ y: -8 }}
        className="relative overflow-hidden rounded-2xl shadow-spark cursor-pointer group"
      >
        {/* 背景图 */}
        <div className="relative h-48">
          <Image
            src={circle.coverImage}
            alt={circle.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
        </div>

        {/* 内容 */}
        <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold">{circle.name}</h3>
                {circle.isOfficial && (
                  <span className="px-2 py-0.5 text-xs bg-spark-primary rounded-full">官方</span>
                )}
              </div>
              <p className="text-sm text-white/80 line-clamp-2 mb-3">{circle.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-white/70">
                <span className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  {circle.memberCount.toLocaleString()}
                </span>
                <span className="flex items-center gap-1">
                  <FileText className="w-4 h-4" />
                  {circle.postCount.toLocaleString()}
                </span>
              </div>
            </div>

            <motion.button
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                circle.isJoined
                  ? "bg-white/20 text-white"
                  : "bg-white text-gray-900 hover:bg-white/90"
              }`}
            >
              {circle.isJoined ? "已加入" : "加入"}
            </motion.button>
          </div>
        </div>
      </motion.div>
    );
  }

  // 默认样式
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="bg-white rounded-2xl shadow-spark overflow-hidden cursor-pointer group"
    >
      {/* 封面图 */}
      <div className="relative h-32">
        <Image
          src={circle.coverImage}
          alt={circle.name}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* 头像 */}
        <div className="absolute -bottom-6 left-4">
          <div className="relative w-16 h-16 rounded-xl overflow-hidden border-4 border-white shadow-lg">
            <Image
              src={circle.avatar}
              alt={circle.name}
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* 官方标识 */}
        {circle.isOfficial && (
          <div className="absolute top-3 right-3 px-2 py-1 text-xs font-medium bg-spark-primary text-white rounded-full">
            官方
          </div>
        )}
      </div>

      {/* 内容 */}
      <div className="pt-8 pb-4 px-4">
        <h3 className="font-bold text-lg text-gray-900 mb-1">{circle.name}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-3">{circle.description}</p>

        {/* 标签 */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {circle.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs bg-gray-100 text-gray-600 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* 统计 */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 text-sm text-gray-500">
            <span className="flex items-center gap-1">
              <Users className="w-4 h-4" />
              {circle.memberCount.toLocaleString()}
            </span>
            <span className="flex items-center gap-1">
              <FileText className="w-4 h-4" />
              {circle.postCount.toLocaleString()}
            </span>
          </div>

          <motion.button
            whileTap={{ scale: 0.95 }}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              circle.isJoined
                ? "bg-gray-100 text-gray-600 hover:bg-gray-200"
                : "bg-spark-primary text-white hover:bg-spark-primary/90"
            }`}
          >
            {circle.isJoined ? "已加入" : "加入"}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
