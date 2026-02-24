"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Home, Compass, Users, Calendar, User, Search, Bell, PlusSquare } from "lucide-react";
import Link from "next/link";

const navItems = [
  { icon: Home, label: "首页", href: "/" },
  { icon: Compass, label: "发现", href: "/explore" },
  { icon: Users, label: "圈子", href: "/circles" },
  { icon: Calendar, label: "活动", href: "/activities" },
  { icon: User, label: "我的", href: "/me" },
];

export function Navbar() {
  const [activeTab, setActiveTab] = useState("首页");
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  return (
    <nav className="nav-spark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-hot flex items-center justify-center">
              <span className="text-white font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-gradient-hot hidden sm:block">Spark</span>
          </Link>

          {/* 搜索框 */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="搜索感兴趣的内容..."
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-spark-primary/20 focus:bg-white transition-all"
              />
            </div>
          </div>

          {/* 右侧按钮 */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* 发布按钮 */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="hidden sm:flex items-center gap-2 px-4 py-2 bg-gradient-hot text-white rounded-full text-sm font-medium"
            >
              <PlusSquare className="w-4 h-4" />
              <span>发布</span>
            </motion.button>

            {/* 通知 */}
            <button className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Bell className="w-5 h-5 text-gray-600" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-spark-primary rounded-full" />
            </button>

            {/* 用户头像 */}
            <div className="w-8 h-8 rounded-full bg-gradient-cool flex items-center justify-center cursor-pointer">
              <span className="text-white text-sm font-medium">我</span>
            </div>
          </div>
        </div>
      </div>

      {/* 底部导航栏（移动端） */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 md:hidden z-50">
        <div className="flex items-center justify-around py-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.label;
            return (
              <Link
                key={item.label}
                href={item.href}
                onClick={() => setActiveTab(item.label)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-colors ${
                  isActive ? "text-spark-primary" : "text-gray-400"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-xs">{item.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 w-8 h-0.5 bg-spark-primary rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* 桌面端导航 */}
      <div className="hidden md:block border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.label;
              return (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setActiveTab(item.label)}
                  className={`flex items-center gap-2 py-3 text-sm font-medium transition-colors relative ${
                    isActive ? "text-spark-primary" : "text-gray-600 hover:text-gray-900"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.div
                      layoutId="desktopActiveTab"
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-spark-primary rounded-full"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    </nav>
  );
}
