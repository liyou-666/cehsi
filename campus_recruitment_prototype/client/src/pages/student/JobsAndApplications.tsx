// 职位列表 + 投递管理页面

import { useState } from "react";
import { useLocation } from "wouter";
import {
  Search, Filter, MapPin, Briefcase, ChevronRight,
  Star, Clock, CheckCircle, XCircle, Eye, Calendar,
  TrendingUp, Send, Building2, SlidersHorizontal
} from "lucide-react";
import { mockJobs, mockApplications } from "@/lib/mockData";
import { toast } from "sonner";
import { MiniAppHeader } from "@/components/PhoneFrame";
import { StudentBottomNav } from "./StudentHome";

// ==================== 职位列表 ====================
export function JobList() {
  const [, navigate] = useLocation();
  const [activeFilter, setActiveFilter] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");
  const filters = ["全部", "互联网", "金融", "制造", "快消", "国企"];

  const filteredJobs = mockJobs.filter((j) =>
    activeFilter === "全部" || j.industry.includes(activeFilter)
  );

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header px-4 pt-2 pb-4">
        <MiniAppHeader title="职位搜索" dark onBack={() => navigate("/student")} />
        <div className="flex items-center gap-2 bg-white/20 rounded-xl px-3 py-2.5">
          <Search size={14} className="text-white/70" />
          <input
            className="flex-1 text-sm text-white placeholder-white/60 bg-transparent outline-none"
            placeholder="搜索职位、企业..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <button onClick={() => toast.info("筛选器", { description: "高级筛选功能" })}>
            <SlidersHorizontal size={16} className="text-white/80" />
          </button>
        </div>
      </div>

      {/* 筛选标签 */}
      <div className="bg-white px-4 py-3 flex gap-2 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {filters.map((f) => (
          <button
            key={f}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              activeFilter === f
                ? "bg-blue-600 text-white"
                : "bg-gray-100 text-gray-600"
            }`}
            onClick={() => setActiveFilter(f)}
          >
            {f}
          </button>
        ))}
      </div>

      {/* 职位列表 */}
      <div className="px-4 py-3 space-y-3">
        <p className="text-xs text-gray-500">共找到 {filteredJobs.length} 个职位</p>
        {filteredJobs.map((job) => (
          <div
            key={job.id}
            className="bg-white rounded-2xl p-4 card-hover cursor-pointer"
            onClick={() => navigate(`/student/job/${job.id}`)}
          >
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
                <img src={job.logo} alt={job.company} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{job.title}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{job.company}</p>
                  </div>
                  <span className="text-blue-600 font-bold text-sm flex-shrink-0">{job.salary}</span>
                </div>
                <div className="flex items-center gap-3 mt-1.5">
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <MapPin size={10} />{job.location}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Briefcase size={10} />{job.type}
                  </span>
                  <span className="flex items-center gap-1 text-xs text-gray-400">
                    <Clock size={10} />截止{job.deadline.slice(5)}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-2 flex-wrap">
                  {job.tags.slice(0, 2).map((tag) => (
                    <span key={tag} className="bg-blue-50 text-blue-600 text-xs px-2 py-0.5 rounded-full">{tag}</span>
                  ))}
                  <div className="ml-auto flex items-center gap-1">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{
                        background: `conic-gradient(${job.matchScore >= 80 ? "#10B981" : job.matchScore >= 60 ? "#F59E0B" : "#EF4444"} ${job.matchScore}%, #e5e7eb ${job.matchScore}%)`
                      }}
                    />
                    <span className={`text-xs font-medium ${job.matchScore >= 80 ? "text-emerald-600" : job.matchScore >= 60 ? "text-amber-600" : "text-red-500"}`}>
                      {job.matchScore}%匹配
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-50">
              <div className="flex gap-1.5">
                {job.isNew && <span className="bg-green-50 text-green-600 text-xs px-2 py-0.5 rounded-full">新发布</span>}
                {job.isHot && <span className="bg-orange-50 text-orange-500 text-xs px-2 py-0.5 rounded-full">🔥 热招</span>}
                <span className="bg-gray-50 text-gray-500 text-xs px-2 py-0.5 rounded-full">招{job.headcount}人</span>
              </div>
              <button
                className="bg-blue-600 text-white text-xs px-4 py-1.5 rounded-full font-medium"
                onClick={(e) => {
                  e.stopPropagation();
                  toast.success("投递成功！", { description: `已投递至 ${job.company} · ${job.title}` });
                }}
              >
                立即投递
              </button>
            </div>
          </div>
        ))}
      </div>

      <StudentBottomNav active="home" />
    </div>
  );
}

// ==================== 职位详情 ====================
export function JobDetail({ id }: { id: number }) {
  const [, navigate] = useLocation();
  const job = mockJobs.find((j) => j.id === id) || mockJobs[0];
  const [applied, setApplied] = useState(false);

  return (
    <div className="bg-gray-50 min-h-screen pb-28">
      <div className="gradient-header">
        <MiniAppHeader title="职位详情" dark onBack={() => navigate("/student/jobs")} />
      </div>

      {/* 基本信息 */}
      <div className="bg-white mx-4 -mt-2 rounded-2xl p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <div className="w-14 h-14 rounded-xl overflow-hidden flex-shrink-0 bg-gray-100">
            <img src={job.logo} alt={job.company} className="w-full h-full object-cover" />
          </div>
          <div className="flex-1">
            <p className="font-bold text-gray-800 text-base">{job.title}</p>
            <p className="text-gray-500 text-sm mt-0.5">{job.company}</p>
            <p className="text-blue-600 font-bold text-lg mt-1">{job.salary} <span className="text-sm font-normal text-gray-400">/ 月</span></p>
          </div>
        </div>
        <div className="flex gap-4 mt-3 pt-3 border-t border-gray-50">
          <div className="text-center">
            <p className="text-xs text-gray-400">地点</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{job.location}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">类型</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{job.type}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">招聘人数</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{job.headcount}人</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-gray-400">截止日期</p>
            <p className="text-sm font-medium text-gray-700 mt-0.5">{job.deadline.slice(5)}</p>
          </div>
        </div>
      </div>

      {/* AI匹配度 */}
      <div className="mx-4 mt-3 bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-white/80 text-xs">AI人岗匹配度</p>
            <div className="flex items-end gap-1 mt-1">
              <span className="text-white font-black text-3xl" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                {job.matchScore}%
              </span>
            </div>
            <p className="text-blue-200 text-xs mt-1">专业对口 · 实习经历匹配</p>
          </div>
          <div className="relative w-16 h-16">
            <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
              <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(255,255,255,0.2)" strokeWidth="3" />
              <circle
                cx="18" cy="18" r="15.9" fill="none"
                stroke="white" strokeWidth="3"
                strokeDasharray={`${job.matchScore} ${100 - job.matchScore}`}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <TrendingUp size={16} className="text-white" />
            </div>
          </div>
        </div>
        <div className="mt-3 flex gap-2 flex-wrap">
          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">✓ 专业对口</span>
          <span className="bg-white/20 text-white text-xs px-2 py-1 rounded-full">✓ 有实习经历</span>
          <span className="bg-red-400/40 text-white text-xs px-2 py-1 rounded-full">✗ 缺少Docker经验</span>
        </div>
      </div>

      {/* 职位描述 */}
      <div className="mx-4 mt-3 bg-white rounded-2xl p-4">
        <p className="font-bold text-gray-800 text-sm mb-2">职位描述</p>
        <p className="text-xs text-gray-600 leading-relaxed">{job.description}</p>
        <p className="font-bold text-gray-800 text-sm mt-3 mb-2">任职要求</p>
        {job.requirements.map((req, i) => (
          <div key={i} className="flex items-center gap-2 text-xs text-gray-600 mb-1">
            <div className="w-1.5 h-1.5 rounded-full bg-blue-600 flex-shrink-0" />
            {req}
          </div>
        ))}
        <p className="font-bold text-gray-800 text-sm mt-3 mb-2">福利待遇</p>
        <div className="flex flex-wrap gap-2">
          {job.benefits.map((b) => (
            <span key={b} className="bg-green-50 text-green-700 text-xs px-2 py-1 rounded-full">{b}</span>
          ))}
        </div>
      </div>

      {/* 底部操作 */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-4 py-3 flex gap-3">
        <button
          className="flex-1 border border-blue-600 text-blue-600 py-3 rounded-xl text-sm font-medium"
          onClick={() => toast.info("预约展位", { description: "已预约线下双选会展位" })}
        >
          预约展位
        </button>
        <button
          className={`flex-1 py-3 rounded-xl text-sm font-bold flex items-center justify-center gap-2 ${applied ? "bg-gray-100 text-gray-400" : "bg-blue-600 text-white"}`}
          onClick={() => {
            setApplied(true);
            toast.success("投递成功！", { description: "企业将在3个工作日内查看您的简历" });
          }}
          disabled={applied}
        >
          <Send size={16} />
          {applied ? "已投递" : "立即投递"}
        </button>
      </div>
    </div>
  );
}

// ==================== 投递管理 ====================
export function Applications() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("全部");
  const tabs = ["全部", "待处理", "面试中", "已结束"];

  const statusConfig: Record<string, { color: string; bg: string; icon: React.ReactNode }> = {
    interview: { color: "text-blue-600", bg: "bg-blue-50", icon: <Calendar size={12} /> },
    read: { color: "text-amber-600", bg: "bg-amber-50", icon: <Eye size={12} /> },
    passed: { color: "text-green-600", bg: "bg-green-50", icon: <CheckCircle size={12} /> },
    rejected: { color: "text-red-500", bg: "bg-red-50", icon: <XCircle size={12} /> },
    submitted: { color: "text-gray-500", bg: "bg-gray-50", icon: <Send size={12} /> },
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="我的投递" dark onBack={() => navigate("/student")} />
      </div>

      {/* 统计 */}
      <div className="px-4 py-3 grid grid-cols-4 gap-2">
        {[
          { label: "已投递", count: 5, color: "text-blue-600" },
          { label: "面试邀请", count: 1, color: "text-green-600" },
          { label: "初筛通过", count: 1, color: "text-amber-600" },
          { label: "不合适", count: 1, color: "text-red-500" },
        ].map((stat) => (
          <div key={stat.label} className="bg-white rounded-xl p-2.5 text-center">
            <p className={`text-xl font-black ${stat.color}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
              {stat.count}
            </p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* 标签 */}
      <div className="bg-white px-4 py-2 flex gap-3">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`text-sm font-medium pb-2 border-b-2 transition-all ${activeTab === tab ? "text-blue-600 border-blue-600" : "text-gray-400 border-transparent"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* 投递列表 */}
      <div className="px-4 py-3 space-y-3">
        {mockApplications.map((app) => {
          const config = statusConfig[app.statusCode] || statusConfig.submitted;
          return (
            <div
              key={app.id}
              className="bg-white rounded-2xl p-4 card-hover cursor-pointer"
              onClick={() => navigate(`/student/job/${app.id}`)}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <p className="font-semibold text-gray-800 text-sm">{app.jobTitle}</p>
                  <div className="flex items-center gap-1.5 mt-1">
                    <Building2 size={11} className="text-gray-400" />
                    <p className="text-xs text-gray-500">{app.company}</p>
                  </div>
                </div>
                <span className={`flex items-center gap-1 text-xs px-2.5 py-1 rounded-full font-medium ${config.color} ${config.bg}`}>
                  {config.icon}
                  {app.status}
                </span>
              </div>
              <div className="flex items-center justify-between mt-3 pt-2 border-t border-gray-50">
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock size={10} />
                  {app.appliedDate} 投递
                </span>
                <div className="flex items-center gap-1">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{
                      background: `conic-gradient(#10B981 ${app.matchScore}%, #e5e7eb ${app.matchScore}%)`
                    }}
                  />
                  <span className="text-xs text-emerald-600 font-medium">{app.matchScore}%匹配</span>
                </div>
              </div>
              {app.statusCode === "interview" && (
                <div className="mt-2 bg-blue-50 rounded-xl p-2.5 flex items-center justify-between">
                  <span className="text-xs text-blue-700">🎉 恭喜！您已获得面试邀请</span>
                  <button
                    className="text-xs text-blue-600 font-medium"
                    onClick={(e) => { e.stopPropagation(); toast.success("面试已确认"); }}
                  >
                    确认时间
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <StudentBottomNav active="home" />
    </div>
  );
}

// ==================== 招聘会页面 ====================
export function RecruitmentFair() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("即将举行");

  const fairs = [
    { id: 1, title: "2026春季大型双选会", date: "2026-03-25", time: "09:00-17:00", location: "综合体育馆", companies: 150, type: "线下", status: "报名中" },
    { id: 2, title: "互联网行业专场直播", date: "2026-03-20", time: "14:00-17:00", location: "线上直播", companies: 30, type: "直播", status: "即将开始" },
    { id: 3, title: "金融行业专场招聘会", date: "2026-04-10", time: "09:00-16:00", location: "学术报告厅", companies: 45, type: "线下", status: "预报名" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="招聘会" dark onBack={() => navigate("/student")} />
      </div>

      <div className="bg-white px-4 py-2 flex gap-4">
        {["即将举行", "往期回顾"].map((tab) => (
          <button
            key={tab}
            className={`text-sm font-medium pb-2 border-b-2 transition-all ${activeTab === tab ? "text-blue-600 border-blue-600" : "text-gray-400 border-transparent"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="px-4 py-3 space-y-3">
        {fairs.map((fair) => (
          <div key={fair.id} className="bg-white rounded-2xl overflow-hidden card-hover cursor-pointer">
            <div className="gradient-header px-4 py-3 flex items-center justify-between">
              <div>
                <p className="text-white font-bold text-sm">{fair.title}</p>
                <p className="text-blue-200 text-xs mt-0.5">{fair.date} · {fair.time}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full font-medium ${fair.type === "直播" ? "bg-orange-500 text-white" : "bg-white/20 text-white"}`}>
                {fair.type}
              </span>
            </div>
            <div className="p-4">
              <div className="flex items-center gap-4 text-xs text-gray-500 mb-3">
                <span className="flex items-center gap-1"><MapPin size={11} />{fair.location}</span>
                <span className="flex items-center gap-1"><Building2 size={11} />{fair.companies}家企业</span>
              </div>
              <div className="flex items-center justify-between">
                <span className={`text-xs px-2 py-1 rounded-full ${fair.status === "报名中" ? "bg-green-50 text-green-600" : fair.status === "即将开始" ? "bg-orange-50 text-orange-500" : "bg-gray-50 text-gray-500"}`}>
                  {fair.status}
                </span>
                <button
                  className="bg-blue-600 text-white text-xs px-4 py-2 rounded-xl font-medium"
                  onClick={() => toast.success("报名成功！", { description: `已报名 ${fair.title}` })}
                >
                  {fair.type === "直播" ? "预约直播" : "立即报名"}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <StudentBottomNav active="fair" />
    </div>
  );
}

// ==================== 工具箱 ====================
export function ToolBox() {
  const [, navigate] = useLocation();

  const tools = [
    { icon: "📄", label: "AI简历诊断", desc: "10秒生成诊断报告", path: "/student/resume-diagnosis", color: "#EFF6FF" },
    { icon: "🎤", label: "模拟面试", desc: "数字人面试官练习", path: "/student/mock-interview", color: "#F0F9FF" },
    { icon: "🎯", label: "人岗匹配", desc: "精准匹配目标岗位", path: "/student/jobs", color: "#ECFDF5" },
    { icon: "🧠", label: "职业性格测试", desc: "MBTI/霍兰德测评", path: "/student/tools", color: "#FFF7ED" },
    { icon: "✍️", label: "简历重写", desc: "针对JD一键优化", path: "/student/tools", color: "#FDF4FF" },
    { icon: "📚", label: "真题库", desc: "500+大厂历年真题", path: "/student/tools", color: "#FFFBEB" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="AI工具箱" dark onBack={() => navigate("/student")} />
      </div>

      <div className="px-4 py-4">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4 mb-4">
          <p className="text-white font-bold text-sm">智能求职助手</p>
          <p className="text-blue-200 text-xs mt-1">基于大模型，为你的求职全程赋能</p>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {tools.map((tool) => (
            <button
              key={tool.label}
              className="bg-white rounded-2xl p-4 text-left card-hover"
              style={{ background: tool.color }}
              onClick={() => {
                if (tool.path !== "/student/tools") {
                  navigate(tool.path);
                } else {
                  toast.info("功能开发中", { description: "该功能即将上线" });
                }
              }}
            >
              <span className="text-3xl">{tool.icon}</span>
              <p className="font-bold text-gray-800 text-sm mt-2">{tool.label}</p>
              <p className="text-xs text-gray-500 mt-0.5">{tool.desc}</p>
            </button>
          ))}
        </div>
      </div>

      <StudentBottomNav active="tools" />
    </div>
  );
}
