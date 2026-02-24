"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Users, MapPin, Calendar, Clock } from "lucide-react";
import Image from "next/image";
import { Activity } from "@/lib/data/social-data";

interface ActivityCardProps {
  activity: Activity;
  variant?: "default" | "compact" | "featured";
}

export function ActivityCard({ activity, variant = "default" }: ActivityCardProps) {
  const [isLiked, setIsLiked] = useState(activity.isLiked);
  const [likesCount, setLikesCount] = useState(activity.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("zh-CN", {
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const formatPrice = (price: number) => {
    return price === 0 ? "免费" : `¥${price}`;
  };

  if (variant === "compact") {
    return (
      <motion.div
        whileHover={{ y: -4 }}
        className="flex gap-4 p-4 bg-white rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer"
      >
        <div className="relative w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
          <Image
            src={activity.coverImage}
            alt={activity.title}
            fill
            className="object-cover"
          />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <h4 className="font-semibold text-gray-900 line-clamp-1">{activity.title}</h4>
            <span className="text-sm font-bold text-spark-primary whitespace-nowrap">
              {formatPrice(activity.price)}
            </span>
          </div>
          <p className="text-sm text-gray-500 mt-1 line-clamp-1">{activity.location}</p>
          <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
            <span className="flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              {formatDate(activity.startTime)}
            </span>
            <span className="flex items-center gap-1">
              <Users className="w-3 h-3" />
              {activity.participants.length}/{activity.maxParticipants}
            </span>
          </div>
        </div>
      </motion.div>
    );
  }

  if (variant === "featured") {
    return (
      <motion.div
        whileHover={{ y: -8 }}
        className="relative overflow-hidden rounded-3xl shadow-spark-lg cursor-pointer group"
      >
        {/* 背景图 */}
        <div className="relative h-80">
          <Image
            src={activity.coverImage}
            alt={activity.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
        </div>

        {/* 内容 */}
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              {/* 标签 */}
              <div className="flex flex-wrap gap-2 mb-3">
                {activity.tags.slice(0, 3).map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-xs font-medium bg-white/20 backdrop-blur-sm rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h3 className="text-2xl font-bold mb-2">{activity.title}</h3>
              <p className="text-white/80 text-sm line-clamp-2 mb-4">
                {activity.description}
              </p>

              <div className="flex items-center gap-6 text-sm text-white/70">
                <span className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  {activity.location}
                </span>
                <span className="flex items-center gap-2">
                  <Clock className="w-4 h-4" />
                  {formatDate(activity.startTime)}
                </span>
                <span className="flex items-center gap-2">
                  <Users className="w-4 h-4" />
                  {activity.participants.length}/{activity.maxParticipants}人
                </span>
              </div>
            </div>

            <div className="flex flex-col items-end gap-3">
              <span className="text-2xl font-bold">{formatPrice(activity.price)}</span>
              <div className="flex items-center gap-2">
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={handleLike}
                  className={`p-3 rounded-full backdrop-blur-sm transition-colors ${
                    isLiked ? "bg-spark-primary text-white" : "bg-white/20 text-white"
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                </motion.button>
                <motion.button
                  whileTap={{ scale: 0.95 }}
                  className={`px-6 py-3 rounded-full font-medium transition-colors ${
                    activity.isJoined
                      ? "bg-white/20 text-white"
                      : "bg-white text-gray-900 hover:bg-white/90"
                  }`}
                >
                  {activity.isJoined ? "已报名" : "立即报名"}
                </motion.button>
              </div>
            </div>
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
      <div className="relative h-48">
        <Image
          src={activity.coverImage}
          alt={activity.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        
        {/* 价格标签 */}
        <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full">
          <span className="text-sm font-bold text-gray-900">{formatPrice(activity.price)}</span>
        </div>

        {/* 状态标签 */}
        <div className="absolute top-4 left-4">
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${
            activity.status === "upcoming"
              ? "bg-spark-success text-white"
              : activity.status === "ongoing"
              ? "bg-spark-primary text-white"
              : "bg-gray-500 text-white"
          }`}>
            {activity.status === "upcoming" ? "即将开始" : activity.status === "ongoing" ? "进行中" : "已结束"}
          </span>
        </div>

        {/* 底部信息 */}
        <div className="absolute bottom-4 left-4 right-4">
          <div className="flex flex-wrap gap-2 mb-2">
            {activity.tags.slice(0, 2).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 text-xs font-medium bg-white/20 backdrop-blur-sm text-white rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* 内容 */}
      <div className="p-5">
        <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">{activity.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-2 mb-4">{activity.description}</p>

        <div className="space-y-2 text-sm text-gray-500 mb-4">
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-spark-primary" />
            <span>{activity.location}</span>
          </div>
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-spark-primary" />
            <span>{formatDate(activity.startTime)}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4 text-spark-primary" />
            <span>{activity.participants.length}/{activity.maxParticipants}人已报名</span>
          </div>
        </div>

        {/* 底部操作 */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {activity.participants.slice(0, 3).map((user, index) => (
                <div
                  key={user.id}
                  className="w-8 h-8 rounded-full border-2 border-white overflow-hidden"
                  style={{ zIndex: 3 - index }}
                >
                  <Image
                    src={user.avatar}
                    alt={user.name}
                    width={32}
                    height={32}
                    className="object-cover"
                  />
                </div>
              ))}
              {activity.participants.length > 3 && (
                <div className="w-8 h-8 rounded-full border-2 border-white bg-gray-100 flex items-center justify-center text-xs text-gray-500">
                  +{activity.participants.length - 3}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={handleLike}
              className={`p-2 rounded-full transition-colors ${
                isLiked ? "text-spark-primary" : "text-gray-400 hover:text-spark-primary"
              }`}
            >
              <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            </motion.button>
            <motion.button
              whileTap={{ scale: 0.95 }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                activity.isJoined
                  ? "bg-gray-100 text-gray-600"
                  : "bg-spark-primary text-white hover:bg-spark-primary/90"
              }`}
            >
              {activity.isJoined ? "已报名" : "报名"}
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
