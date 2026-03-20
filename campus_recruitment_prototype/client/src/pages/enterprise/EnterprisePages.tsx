// 企业端页面集合
// Design: 深蓝侧边栏 + 白色内容区，PC风格但适配手机宽度

import { useState } from "react";
import { useLocation } from "wouter";
import {
  Briefcase, Users, FileText, Radio, Bell, Settings,
  Plus, Search, Filter, ChevronRight, Star, CheckCircle,
  XCircle, Clock, TrendingUp, Download, MessageSquare,
  Building2, MapPin, DollarSign, Zap, Eye, MoreHorizontal,
  AlertCircle, Send, Calendar, BarChart2, Shield
} from "lucide-react";
import { mockEnterpriseResumes, mockJobs } from "@/lib/mockData";
import { toast } from "sonner";
import { MiniAppHeader } from "@/components/PhoneFrame";

// ==================== 企业端导航 ====================
function EnterpriseBottomNav({ active }: { active: string }) {
  const [, navigate] = useLocation();
  const navItems = [
    { key: "home", label: "工作台", icon: "🏢", path: "/enterprise" },
    { key: "jobs", label: "职位管理", icon: "💼", path: "/enterprise/jobs" },
    { key: "resumes", label: "简历库", icon: "📋", path: "/enterprise/resumes" },
    { key: "events", label: "宣讲会", icon: "📢", path: "/enterprise/events" },
    { key: "profile", label: "企业", icon: "⚙️", path: "/enterprise/profile" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around px-1 py-2 z-50"
      style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
      {navItems.map((item) => (
        <button
          key={item.key}
          className="flex flex-col items-center gap-0.5 px-3 py-1"
          onClick={() => navigate(item.path)}
        >
          <span className="text-lg leading-none">{item.icon}</span>
          <span className={`text-xs ${active === item.key ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
            {item.label}
          </span>
          {active === item.key && <div className="w-1 h-1 rounded-full bg-blue-600 mt-0.5" />}
        </button>
      ))}
    </div>
  );
}

// ==================== 企业工作台首页 ====================
export function EnterpriseHome() {
  const [, navigate] = useLocation();

  const stats = [
    { label: "在招职位", value: 8, color: "text-blue-600", bg: "bg-blue-50", icon: Briefcase },
    { label: "收到简历", value: 156, color: "text-green-600", bg: "bg-green-50", icon: FileText },
    { label: "待处理", value: 23, color: "text-amber-600", bg: "bg-amber-50", icon: Clock },
    { label: "已邀面试", value: 12, color: "text-purple-600", bg: "bg-purple-50", icon: Users },
  ];

  const recentResumes = mockEnterpriseResumes.slice(0, 3);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 头部 */}
      <div className="gradient-header px-4 pt-2 pb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center">
              <Building2 size={20} className="text-white" />
            </div>
            <div>
              <p className="text-white font-bold text-sm">腾讯科技有限公司</p>
              <div className="flex items-center gap-1">
                <Shield size={10} className="text-green-300" />
                <p className="text-blue-200 text-xs">已认证企业</p>
              </div>
            </div>
          </div>
          <button className="relative p-2 rounded-full bg-white/20" onClick={() => toast.info("通知中心")}>
            <Bell size={18} className="text-white" />
            <span className="absolute top-1 right-1 w-2 h-2 bg-red-400 rounded-full" />
          </button>
        </div>
      </div>

      {/* 数据统计 */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-xs text-gray-500 mb-3">今日数据概览</p>
          <div className="grid grid-cols-4 gap-2">
            {stats.map((stat) => (
              <div key={stat.label} className={`${stat.bg} rounded-xl p-2.5 text-center`}>
                <p className={`text-xl font-black ${stat.color}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  {stat.value}
                </p>
                <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 快捷操作 */}
      <div className="px-4 mt-4">
        <div className="grid grid-cols-2 gap-3">
          <button
            className="bg-blue-600 rounded-2xl p-4 text-left"
            onClick={() => navigate("/enterprise/jobs/publish")}
          >
            <Plus size={20} className="text-white mb-2" />
            <p className="text-white font-bold text-sm">发布新职位</p>
            <p className="text-blue-200 text-xs mt-0.5">AI辅助撰写JD</p>
          </button>
          <button
            className="bg-white rounded-2xl p-4 text-left card-hover"
            onClick={() => navigate("/enterprise/resumes")}
          >
            <Zap size={20} className="text-amber-500 mb-2" />
            <p className="text-gray-800 font-bold text-sm">AI简历初筛</p>
            <p className="text-gray-500 text-xs mt-0.5">23份待处理</p>
          </button>
        </div>
      </div>

      {/* 最新简历 */}
      <div className="px-4 mt-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-bold text-gray-800 text-sm">最新收到简历</h3>
          <button className="text-xs text-blue-600 flex items-center gap-0.5" onClick={() => navigate("/enterprise/resumes")}>
            全部 <ChevronRight size={12} />
          </button>
        </div>
        <div className="space-y-2">
          {recentResumes.map((resume) => (
            <div key={resume.id} className="bg-white rounded-2xl p-3 flex items-center gap-3 card-hover cursor-pointer"
              onClick={() => navigate("/enterprise/resumes")}>
              <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-sm">{resume.name[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <p className="font-medium text-gray-800 text-sm">{resume.name}</p>
                  <span className="text-xs text-gray-400">{resume.school}</span>
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{resume.major} · GPA {resume.gpa}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <div className={`text-sm font-bold ${resume.aiScore >= 90 ? "text-green-600" : resume.aiScore >= 75 ? "text-blue-600" : "text-amber-600"}`}
                  style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  {resume.aiScore}
                </div>
                <p className="text-xs text-gray-400">AI评分</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <EnterpriseBottomNav active="home" />
    </div>
  );
}

// ==================== 职位管理 ====================
export function EnterpriseJobs() {
  const [, navigate] = useLocation();

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="职位管理" dark onBack={() => navigate("/enterprise")}
          rightAction={
            <button onClick={() => navigate("/enterprise/jobs/publish")} className="text-white">
              <Plus size={18} />
            </button>
          }
        />
      </div>

      <div className="px-4 py-3 space-y-3">
        {mockJobs.slice(0, 4).map((job) => (
          <div key={job.id} className="bg-white rounded-2xl p-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="font-bold text-gray-800 text-sm">{job.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{job.salary} · {job.location} · 招{job.headcount}人</p>
              </div>
              <span className="bg-green-50 text-green-600 text-xs px-2 py-1 rounded-full flex-shrink-0">招聘中</span>
            </div>
            <div className="flex items-center gap-4 mt-3 pt-3 border-t border-gray-50 text-xs text-gray-500">
              <span className="flex items-center gap-1"><Eye size={11} />浏览 {job.headcount * 23}</span>
              <span className="flex items-center gap-1"><Send size={11} />投递 {job.headcount * 8}</span>
              <span className="flex items-center gap-1"><Clock size={11} />截止 {job.deadline.slice(5)}</span>
              <button className="ml-auto text-blue-600 font-medium" onClick={() => navigate("/enterprise/resumes")}>
                查看简历
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="px-4">
        <button
          className="w-full border-2 border-dashed border-blue-300 rounded-2xl py-4 text-blue-600 text-sm font-medium flex items-center justify-center gap-2"
          onClick={() => navigate("/enterprise/jobs/publish")}
        >
          <Plus size={16} />
          发布新职位
        </button>
      </div>

      <EnterpriseBottomNav active="jobs" />
    </div>
  );
}

// ==================== 发布职位 ====================
export function PublishJob() {
  const [, navigate] = useLocation();
  const [step, setStep] = useState(1);
  const [aiGenerating, setAiGenerating] = useState(false);
  const [jdGenerated, setJdGenerated] = useState(false);
  const [formData, setFormData] = useState({
    title: "",
    salary: "",
    location: "",
    headcount: "",
    keywords: "",
    jd: "",
  });

  const handleAiGenerate = () => {
    if (!formData.keywords) {
      toast.error("请先输入职位关键词");
      return;
    }
    setAiGenerating(true);
    setTimeout(() => {
      setAiGenerating(false);
      setJdGenerated(true);
      setFormData(prev => ({
        ...prev,
        jd: `我们正在寻找一位优秀的${formData.title || "前端开发工程师"}加入我们的团队。\n\n【岗位职责】\n1. 负责公司核心产品的前端架构设计与开发\n2. 与产品、设计团队紧密协作，将设计稿高质量还原\n3. 持续优化前端性能，提升用户体验\n4. 参与技术方案评审，推动前端工程化建设\n\n【任职要求】\n1. 本科及以上学历，计算机相关专业\n2. 熟练掌握 ${formData.keywords || "React, TypeScript"}\n3. 具备良好的代码规范意识和团队协作能力\n4. 有大型项目经验者优先`
      }));
      toast.success("AI已生成职位描述！");
    }, 2000);
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-24">
      <div className="gradient-header">
        <MiniAppHeader title="发布职位" dark onBack={() => navigate("/enterprise/jobs")} />
      </div>

      {/* 步骤指示 */}
      <div className="bg-white px-4 py-3 flex items-center justify-center gap-2">
        {["基本信息", "AI写JD", "发布确认"].map((s, i) => (
          <div key={s} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${i + 1 <= step ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-400"}`}>
              {i + 1 < step ? "✓" : i + 1}
            </div>
            <span className={`text-xs ${i + 1 <= step ? "text-blue-600 font-medium" : "text-gray-400"}`}>{s}</span>
            {i < 2 && <div className={`w-6 h-0.5 ${i + 1 < step ? "bg-blue-600" : "bg-gray-200"}`} />}
          </div>
        ))}
      </div>

      <div className="px-4 py-4">
        {step === 1 && (
          <div className="space-y-3">
            {[
              { label: "职位名称", key: "title", placeholder: "如：前端开发工程师" },
              { label: "薪资范围", key: "salary", placeholder: "如：20-35K" },
              { label: "工作地点", key: "location", placeholder: "如：深圳" },
              { label: "招聘人数", key: "headcount", placeholder: "如：5" },
            ].map((field) => (
              <div key={field.key} className="bg-white rounded-2xl p-4">
                <label className="text-xs text-gray-500 mb-2 block">{field.label}</label>
                <input
                  className="w-full text-sm text-gray-800 outline-none"
                  placeholder={field.placeholder}
                  value={formData[field.key as keyof typeof formData]}
                  onChange={(e) => setFormData(prev => ({ ...prev, [field.key]: e.target.value }))}
                />
              </div>
            ))}
            <button
              className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-sm"
              onClick={() => setStep(2)}
            >
              下一步：AI撰写JD
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-3">
            <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Zap size={16} className="text-white" />
                <p className="text-white font-bold text-sm">AI辅助撰写职位描述</p>
              </div>
              <p className="text-blue-200 text-xs">输入关键词，AI将自动生成专业、吸引人的JD</p>
            </div>

            <div className="bg-white rounded-2xl p-4">
              <label className="text-xs text-gray-500 mb-2 block">核心技能关键词</label>
              <input
                className="w-full text-sm text-gray-800 outline-none border-b border-gray-100 pb-2"
                placeholder="如：React, TypeScript, Node.js"
                value={formData.keywords}
                onChange={(e) => setFormData(prev => ({ ...prev, keywords: e.target.value }))}
              />
              <button
                className={`mt-3 w-full py-2.5 rounded-xl text-sm font-medium flex items-center justify-center gap-2 ${aiGenerating ? "bg-gray-100 text-gray-400" : "bg-blue-50 text-blue-600"}`}
                onClick={handleAiGenerate}
                disabled={aiGenerating}
              >
                {aiGenerating ? (
                  <>
                    <div className="w-4 h-4 border-2 border-blue-300 border-t-blue-600 rounded-full animate-spin" />
                    AI生成中...
                  </>
                ) : (
                  <>
                    <Zap size={14} />
                    AI一键生成JD
                  </>
                )}
              </button>
            </div>

            {jdGenerated && (
              <div className="bg-white rounded-2xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <label className="text-xs text-gray-500">职位描述（可编辑）</label>
                  <span className="bg-green-50 text-green-600 text-xs px-2 py-0.5 rounded-full">AI已生成</span>
                </div>
                <textarea
                  className="w-full text-xs text-gray-700 outline-none leading-relaxed resize-none"
                  rows={8}
                  value={formData.jd}
                  onChange={(e) => setFormData(prev => ({ ...prev, jd: e.target.value }))}
                />
              </div>
            )}

            <div className="flex gap-3">
              <button className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl text-sm" onClick={() => setStep(1)}>
                上一步
              </button>
              <button
                className="flex-1 bg-blue-600 text-white py-3 rounded-xl text-sm font-bold"
                onClick={() => setStep(3)}
              >
                下一步
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-3">
            <div className="bg-white rounded-2xl p-4">
              <p className="font-bold text-gray-800 text-sm mb-3">发布信息确认</p>
              <div className="space-y-2">
                {[
                  { label: "职位名称", value: formData.title || "前端开发工程师" },
                  { label: "薪资范围", value: formData.salary || "20-35K" },
                  { label: "工作地点", value: formData.location || "深圳" },
                  { label: "招聘人数", value: `${formData.headcount || "5"}人` },
                ].map((item) => (
                  <div key={item.label} className="flex items-center justify-between text-sm">
                    <span className="text-gray-500">{item.label}</span>
                    <span className="font-medium text-gray-800">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-blue-50 rounded-2xl p-4">
              <div className="flex items-center gap-2 mb-1">
                <Zap size={14} className="text-blue-600" />
                <p className="text-sm font-medium text-blue-800">AI简历初筛已开启</p>
              </div>
              <p className="text-xs text-blue-600">系统将自动对收到的简历进行评分和排序</p>
            </div>

            <div className="flex gap-3">
              <button className="flex-1 border border-gray-200 text-gray-600 py-3 rounded-xl text-sm" onClick={() => setStep(2)}>
                上一步
              </button>
              <button
                className="flex-1 bg-blue-600 text-white py-3 rounded-xl text-sm font-bold"
                onClick={() => {
                  toast.success("职位发布成功！", { description: "AI简历初筛已自动开启" });
                  navigate("/enterprise/jobs");
                }}
              >
                确认发布
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ==================== 简历管理 + AI初筛 ====================
export function ResumeManagement() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("AI推荐");
  const [selectedResume, setSelectedResume] = useState<number | null>(null);
  const tabs = ["AI推荐", "全部", "已邀面试", "不合适"];

  const scoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 75) return "text-blue-600";
    return "text-amber-600";
  };

  const scoreBg = (score: number) => {
    if (score >= 90) return "bg-green-50";
    if (score >= 75) return "bg-blue-50";
    return "bg-amber-50";
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="简历管理" dark onBack={() => navigate("/enterprise")} />
      </div>

      {/* AI初筛说明 */}
      <div className="px-4 py-3">
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-3 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Zap size={18} className="text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">AI初筛已完成</p>
            <p className="text-blue-200 text-xs">共处理 {mockEnterpriseResumes.length} 份简历，已按匹配度排序</p>
          </div>
        </div>
      </div>

      {/* 标签 */}
      <div className="bg-white px-4 py-2 flex gap-4">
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

      {/* 简历列表 */}
      <div className="px-4 py-3 space-y-3">
        {mockEnterpriseResumes.map((resume) => (
          <div
            key={resume.id}
            className={`bg-white rounded-2xl p-4 cursor-pointer transition-all ${selectedResume === resume.id ? "ring-2 ring-blue-600" : "card-hover"}`}
            onClick={() => setSelectedResume(selectedResume === resume.id ? null : resume.id)}
          >
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-blue-100 flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold">{resume.name[0]}</span>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{resume.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{resume.school} · {resume.major}</p>
                  </div>
                  <div className={`${scoreBg(resume.aiScore)} rounded-xl px-2.5 py-1.5 text-center flex-shrink-0`}>
                    <p className={`text-lg font-black ${scoreColor(resume.aiScore)}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
                      {resume.aiScore}
                    </p>
                    <p className="text-xs text-gray-400">AI评分</p>
                  </div>
                </div>
                <div className="flex items-center gap-3 mt-1.5 text-xs text-gray-400">
                  <span>GPA {resume.gpa}</span>
                  <span>{resume.internships}段实习</span>
                </div>
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {resume.tags.map((tag) => (
                    <span key={tag} className={`text-xs px-2 py-0.5 rounded-full ${tag.includes("高") ? "bg-green-50 text-green-600" : "bg-blue-50 text-blue-600"}`}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* 展开的AI分析 */}
            {selectedResume === resume.id && (
              <div className="mt-3 pt-3 border-t border-gray-50">
                <p className="text-xs font-medium text-gray-600 mb-2">AI匹配分析</p>
                <div className="bg-blue-50 rounded-xl p-3 mb-3">
                  <p className="text-xs text-blue-700 leading-relaxed">
                    ✓ 专业完全对口（计算机/软件工程）<br />
                    ✓ 技能栈与岗位要求高度匹配<br />
                    ✓ 有{resume.internships}段相关实习经历<br />
                    ⚠ 建议重点考察分布式系统经验
                  </p>
                </div>
                <div className="flex gap-2">
                  <button
                    className="flex-1 border border-red-200 text-red-500 text-xs py-2 rounded-xl"
                    onClick={(e) => { e.stopPropagation(); toast.info("已标记为不合适"); }}
                  >
                    不合适
                  </button>
                  <button
                    className="flex-1 border border-blue-200 text-blue-600 text-xs py-2 rounded-xl"
                    onClick={(e) => { e.stopPropagation(); toast.success("已发起沟通"); }}
                  >
                    发消息
                  </button>
                  <button
                    className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-xl font-medium"
                    onClick={(e) => { e.stopPropagation(); toast.success("面试邀请已发送！"); }}
                  >
                    邀请面试
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <EnterpriseBottomNav active="resumes" />
    </div>
  );
}

// ==================== 宣讲会管理 ====================
export function EnterpriseEvents() {
  const [, navigate] = useLocation();

  const events = [
    { id: 1, title: "腾讯2026校园宣讲会", date: "2026-03-25", time: "14:00-16:00", location: "综合楼报告厅", type: "线下", status: "已审核", booth: "A区-12号", registered: 234 },
    { id: 2, title: "腾讯云技术直播专场", date: "2026-03-22", time: "19:00-21:00", location: "线上直播", type: "直播", status: "待审核", booth: "-", registered: 0 },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="宣讲会管理" dark onBack={() => navigate("/enterprise")}
          rightAction={
            <button onClick={() => toast.info("新建宣讲会")} className="text-white">
              <Plus size={18} />
            </button>
          }
        />
      </div>

      <div className="px-4 py-4 space-y-3">
        {events.map((event) => (
          <div key={event.id} className="bg-white rounded-2xl overflow-hidden">
            <div className={`px-4 py-3 flex items-center justify-between ${event.type === "直播" ? "bg-orange-500" : "gradient-header"}`}>
              <div>
                <p className="text-white font-bold text-sm">{event.title}</p>
                <p className="text-white/70 text-xs mt-0.5">{event.date} · {event.time}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full ${event.status === "已审核" ? "bg-green-400/30 text-white" : "bg-white/20 text-white"}`}>
                {event.status}
              </span>
            </div>
            <div className="p-4">
              <div className="grid grid-cols-3 gap-3 mb-3">
                <div className="text-center">
                  <p className="text-xs text-gray-400">地点</p>
                  <p className="text-xs font-medium text-gray-700 mt-0.5">{event.location}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">展位号</p>
                  <p className="text-xs font-medium text-gray-700 mt-0.5">{event.booth}</p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-gray-400">已报名</p>
                  <p className="text-xs font-bold text-blue-600 mt-0.5">{event.registered}人</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button
                  className="flex-1 border border-gray-200 text-gray-600 text-xs py-2 rounded-xl"
                  onClick={() => toast.info("编辑宣讲会信息")}
                >
                  编辑信息
                </button>
                <button
                  className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-xl font-medium"
                  onClick={() => toast.success(event.type === "直播" ? "直播已开启" : "签到二维码已生成")}
                >
                  {event.type === "直播" ? "开启直播" : "生成签到码"}
                </button>
              </div>
            </div>
          </div>
        ))}

        <button
          className="w-full border-2 border-dashed border-blue-300 rounded-2xl py-4 text-blue-600 text-sm font-medium flex items-center justify-center gap-2"
          onClick={() => toast.info("新建宣讲会", { description: "填写宣讲会信息后提交审核" })}
        >
          <Plus size={16} />
          申请参加招聘会
        </button>
      </div>

      <EnterpriseBottomNav active="events" />
    </div>
  );
}
