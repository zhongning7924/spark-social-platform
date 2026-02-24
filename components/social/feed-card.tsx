"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Heart, MessageCircle, Share2, Bookmark, MapPin, MoreHorizontal } from "lucide-react";
import Image from "next/image";
import { Post } from "@/lib/data/social-data";

interface FeedCardProps {
  post: Post;
}

export function FeedCard({ post }: FeedCardProps) {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    setIsLiked(!isLiked);
    setLikesCount(isLiked ? likesCount - 1 : likesCount + 1);
  };

  const formatTime = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hours / 24);

    if (hours < 1) return "刚刚";
    if (hours < 24) return `${hours}小时前`;
    if (days < 7) return `${days}天前`;
    return date.toLocaleDateString("zh-CN", { month: "short", day: "numeric" });
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-2xl shadow-spark overflow-hidden mb-6"
    >
      {/* 头部：用户信息 */}
      <div className="flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <Image
              src={post.author.avatar}
              alt={post.author.name}
              width={44}
              height={44}
              className="rounded-full object-cover border-2 border-white shadow-md"
            />
            {post.author.isVerified && (
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-spark-primary rounded-full flex items-center justify-center">
                <svg className="w-2.5 h-2.5 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              </div>
            )}
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{post.author.name}</h3>
            <p className="text-sm text-gray-500">{formatTime(post.createdAt)}</p>
          </div>
        </div>
        <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
          <MoreHorizontal className="w-5 h-5 text-gray-400" />
        </button>
      </div>

      {/* 内容 */}
      <div className="px-4 pb-3">
        <p className="text-gray-800 leading-relaxed whitespace-pre-wrap">{post.content}</p>
        {post.location && (
          <div className="flex items-center gap-1 mt-2 text-spark-primary">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{post.location}</span>
          </div>
        )}
      </div>

      {/* 图片 */}
      {post.images && post.images.length > 0 && (
        <div className={`grid gap-1 px-4 pb-4 ${
          post.images.length === 1 ? "grid-cols-1" :
          post.images.length === 2 ? "grid-cols-2" :
          "grid-cols-3"
        }`}>
          {post.images.map((image, index) => (
            <div
              key={index}
              className={`relative overflow-hidden rounded-xl ${
                post.images!.length === 1 ? "aspect-[4/3]" : "aspect-square"
              }`}
            >
              <Image
                src={image}
                alt={`图片 ${index + 1}`}
                fill
                className="object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      )}

      {/* 标签 */}
      {post.tags.length > 0 && (
        <div className="flex flex-wrap gap-2 px-4 pb-3">
          {post.tags.map((tag) => (
            <span
              key={tag}
              className="tag-spark text-xs cursor-pointer hover:bg-spark-primary/20 transition-colors"
            >
              #{tag}
            </span>
          ))}
        </div>
      )}

      {/* 互动按钮 */}
      <div className="flex items-center justify-between px-4 py-3 border-t border-gray-100">
        <div className="flex items-center gap-6">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleLike}
            className={`flex items-center gap-2 transition-colors ${
              isLiked ? "text-spark-primary" : "text-gray-500 hover:text-spark-primary"
            }`}
          >
            <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
            <span className="text-sm font-medium">{likesCount}</span>
          </motion.button>

          <button className="flex items-center gap-2 text-gray-500 hover:text-spark-info transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">{post.comments}</span>
          </button>

          <button className="flex items-center gap-2 text-gray-500 hover:text-spark-success transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm font-medium">{post.shares}</span>
          </button>
        </div>

        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsSaved(!isSaved)}
          className={`transition-colors ${
            isSaved ? "text-spark-accent" : "text-gray-500 hover:text-spark-accent"
          }`}
        >
          <Bookmark className={`w-5 h-5 ${isSaved ? "fill-current" : ""}`} />
        </motion.button>
      </div>
    </motion.article>
  );
}
