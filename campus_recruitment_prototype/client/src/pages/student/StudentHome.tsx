// 学生端首页
// Design: 渐变蓝色顶部 + 功能快捷入口 + AI推荐职位流

import { useState } from "react";
import { useLocation } from "wouter";
import {
  Search, Bell, FileText, Video, Target, Send,
  ChevronRight, Star, MapPin, Briefcase, Zap,
  TrendingUp, Calendar, Users, Play
} from "lucide-react";
import { mockJobs, mockCompanies } from "@/lib/mockData";
import { toast } from "sonner";

const HERO_BANNER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663154349754/LXG4ujSFH4dGmwCzLRLnxY/hero_banner-PyNufpAE9PzEe2JnnGCbdv.webp";

export default function StudentHome() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");

  const quickActions = [
    { icon: FileText, label: "AI简历诊断", color: "#1A56DB", bg: "#EFF6FF", path: "/student/resume-diagnosis" },
    { icon: Video, label: "模拟面试", color: "#0EA5E9", bg: "#F0F9FF", path: "/student/mock-interview" },
    { icon: Target, label: "人岗匹配", color: "#10B981", bg: "#ECFDF5", path: "/student/jobs" },
    { icon: Send, label: "我的投递", color: "#F59E0B", bg: "#FFFBEB", path: "/student/applications" },
  ];

  const upcomingEvents = [
    { id: 1, title: "2026春季大型双选会", date: "3月25日", companies: 150, type: "线下", urgent: true },
    { id: 2, title: "互联网专场直播带岗", date: "3月20日", companies: 30, type: "直播", urgent: false },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 渐变头部 */}
      <div className="gradient-header px-4 pt-2 pb-6">
        {/* 顶部操作栏 */}
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-blue-200 text-xs">欢迎回来</p>
            <p className="text-white font-bold text-base">张同学 👋</p>
          </div>
          <button
            className="relative p-2 rounded-full bg-white/20"
            onClick={() => toast.info("消息中心", { description: "您有3条未读消息" })}
          >
            <Bell size={18} className="text-white" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full" />
          </button>
        </div>

        {/* 搜索栏 */}
        <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-3 shadow-sm">
          <Search size={16} className="text-gray-400 flex-shrink-0" />
          <input
            type="text"
            placeholder="搜索职位、企业、技能..."
            className="flex-1 text-sm outline-none text-gray-700 bg-transparent"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button
            className="text-xs text-blue-600 font-medium flex-shrink-0"
            onClick={() => navigate("/student/jobs")}
          >
            搜索
          </button>
        </div>
      </div>

      {/* Banner区 */}
      <div className="px-4 -mt-3">
        <div
          className="rounded-2xl overflow-hidden shadow-md cursor-pointer relative"
          style={{ height: 140 }}
          onClick={() => navigate("/student/fair")}
        >
          <img src={HERO_BANNER} alt="招聘会" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/60 to-transparent flex items-center px-4">
            <div>
              <span className="bg-red-500 text-white text-xs px-2 py-0.5 rounded-full font-medium">即将开始</span>
              <p className="text-white font-bold text-base mt-1">2026春季双选会</p>
              <p className="text-blue-200 text-xs">3月25日 · 150家企业参与</p>
            </div>
          </div>
          <div className="absolute right-4 bottom-4">
            <button
              className="flex items-center gap-1 bg-white/90 text-blue-700 text-xs px-3 py-1.5 rounded-full font-medium"
              onClick={(e) => { e.stopPropagation(); toast.success("直播预约成功！"); }}
            >
              <Play size={10} />
              直播预约
            </button>
          </div>
        </div>
      </div>

      {/* 核心功能区 */}
      <div className="px-4 mt-4">
        <div className="grid grid-cols-4 gap-3">
          {quickActions.map((action) => (
            <button
              key={action.label}
              className="flex flex-col items-center gap-2 p-3 rounded-2xl card-hover"
              style={{ background: action.bg }}
              onClick={() => navigate(action.path)}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: action.color }}
              >
                <action.icon size={18} className="text-white" />
              </div>
              <span className="text-xs font-medium text-gray-700 text-center leading-tight">{action.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* 近期活动 */}
      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 text-sm">近期招聘活动</h3>
          <button
            className="text-xs text-blue-600 flex items-center gap-0.5"
            onClick={() => navigate("/student/fair")}
          >
            全部 <ChevronRight size={12} />
          </button>
        </div>
        <div className="space-y-2">
          {upcomingEvents.map((event) => (
            <div
              key={event.id}
              className="bg-white rounded-2xl p-3 flex items-center gap-3 card-hover cursor-pointer"
              onClick={() => navigate("/student/fair")}
            >
              <div className="w-12 h-12 rounded-xl gradient-header flex items-center justify-center flex-shrink-0">
                <Calendar size={20} className="text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-800 text-sm truncate">{event.title}</p>
                  {event.urgent && (
                    <span className="bg-red-50 text-red-500 text-xs px-1.5 py-0.5 rounded-full flex-shrink-0">火热</span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">
                  {event.date} · {event.companies}家企业 · {event.type}
                </p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${event.type === "直播" ? "bg-orange-50 text-orange-500" : "bg-blue-50 text-blue-600"}`}>
                {event.type}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* AI推荐职位 */}
      <div className="px-4 mt-5">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-md bg-blue-600 flex items-center justify-center">
              <Zap size={12} className="text-white" />
            </div>
            <h3 className="font-bold text-gray-800 text-sm">AI为你推荐</h3>
          </div>
          <button
            className="text-xs text-blue-600 flex items-center gap-0.5"
            onClick={() => navigate("/student/jobs")}
          >
            更多 <ChevronRight size={12} />
          </button>
        </div>

        <div className="space-y-3">
          {mockJobs.slice(0, 3).map((job) => (
            <div
              key={job.id}
              className="bg-white rounded-2xl p-4 card-hover cursor-pointer"
              onClick={() => navigate(`/student/job/${job.id}`)}
            >
              <div className="flex items-start gap-3">
                <div className="w-11 h-11 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                  <img src={job.logo} alt={job.company} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <p className="font-semibold text-gray-800 text-sm">{job.title}</p>
                    <span className="text-blue-600 font-bold text-sm">{job.salary}</span>
                  </div>
                  <p className="text-gray-500 text-xs mt-0.5">{job.company}</p>
                  <div className="flex items-center gap-3 mt-1.5">
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <MapPin size={10} />
                      {job.location}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-gray-400">
                      <Briefcase size={10} />
                      {job.type}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-2">
                    {job.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full">
                        {tag}
                      </span>
                    ))}
                    <div className="ml-auto flex items-center gap-1">
                      <div
                        className="w-4 h-4 rounded-full flex items-center justify-center"
                        style={{
                          background: `conic-gradient(#10B981 ${job.matchScore}%, #e5e7eb ${job.matchScore}%)`,
                        }}
                      />
                      <span className="text-xs font-medium text-emerald-600">{job.matchScore}%匹配</span>
                    </div>
                  </div>
                </div>
              </div>
              {(job.isNew || job.isHot) && (
                <div className="flex gap-1.5 mt-2 pt-2 border-t border-gray-50">
                  {job.isNew && <span className="bg-green-50 text-green-600 text-xs px-2 py-0.5 rounded-full">新发布</span>}
                  {job.isHot && <span className="bg-orange-50 text-orange-500 text-xs px-2 py-0.5 rounded-full">🔥 热招</span>}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 热门企业 */}
      <div className="px-4 mt-5 mb-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 text-sm">热门企业</h3>
          <button
            className="text-xs text-blue-600 flex items-center gap-0.5"
            onClick={() => navigate("/student/companies")}
          >
            全部 <ChevronRight size={12} />
          </button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {mockCompanies.map((company) => (
            <div
              key={company.id}
              className="flex-shrink-0 bg-white rounded-2xl p-3 w-28 text-center card-hover cursor-pointer"
              onClick={() => toast.info(`${company.name}`, { description: `${company.jobCount}个在招职位` })}
            >
              <div className="w-12 h-12 rounded-xl overflow-hidden mx-auto mb-2 bg-gray-100">
                <img src={company.logo} alt={company.name} className="w-full h-full object-cover" />
              </div>
              <p className="text-xs font-medium text-gray-800 truncate">{company.name}</p>
              <p className="text-xs text-blue-600 mt-0.5">{company.jobCount}个职位</p>
            </div>
          ))}
        </div>
      </div>

      {/* 底部导航 */}
      <StudentBottomNav active="home" />
    </div>
  );
}

export function StudentBottomNav({ active }: { active: string }) {
  const [, navigate] = useLocation();
  const navItems = [
    { key: "home", label: "首页", icon: "🏠", path: "/student" },
    { key: "fair", label: "招聘会", icon: "🎪", path: "/student/fair" },
    { key: "tools", label: "工具箱", icon: "🧰", path: "/student/tools" },
    { key: "messages", label: "消息", icon: "💬", path: "/student/messages" },
    { key: "profile", label: "我的", icon: "👤", path: "/student/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around px-1 py-2 z-50"
      style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
      {navItems.map((item) => (
        <button
          key={item.key}
          className="flex flex-col items-center gap-0.5 px-3 py-1"
          onClick={() => {
            if (item.key === "messages" || item.key === "profile") {
              toast.info("功能开发中", { description: "该功能即将上线" });
            } else {
              navigate(item.path);
            }
          }}
        >
          <span className="text-lg leading-none">{item.icon}</span>
          <span className={`text-xs ${active === item.key ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
            {item.label}
          </span>
          {active === item.key && (
            <div className="w-1 h-1 rounded-full bg-blue-600 mt-0.5" />
          )}
        </button>
      ))}
    </div>
  );
}
