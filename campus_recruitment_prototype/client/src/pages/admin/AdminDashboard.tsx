// 管理端数据驾驶舱
// Design: 深色侧边栏 + 数据可视化 + 预警系统

import { useState } from "react";
import { useLocation } from "wouter";
import {
  BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from "recharts";
import {
  Users, Building2, Briefcase, TrendingUp, AlertTriangle,
  Bell, Download, ChevronRight, CheckCircle, XCircle,
  Eye, Shield, BarChart2, FileText, Settings, Home,
  Activity, AlertCircle, Clock, Filter, Plus
} from "lucide-react";
import { mockDashboardData } from "@/lib/mockData";
import { toast } from "sonner";
import { MiniAppHeader } from "@/components/PhoneFrame";

const DATA_DASHBOARD_BG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663154349754/LXG4ujSFH4dGmwCzLRLnxY/data_dashboard_bg-Q7Jwae5b3NbqTwta4QcWUi.webp";

// ==================== 管理端导航 ====================
function AdminBottomNav({ active }: { active: string }) {
  const [, navigate] = useLocation();
  const navItems = [
    { key: "dashboard", label: "数据大屏", icon: "📊", path: "/admin" },
    { key: "companies", label: "企业审核", icon: "🏢", path: "/admin/companies" },
    { key: "alerts", label: "预警中心", icon: "🔔", path: "/admin/alerts" },
    { key: "reports", label: "报表导出", icon: "📈", path: "/admin/reports" },
    { key: "settings", label: "系统设置", icon: "⚙️", path: "/admin/settings" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 flex items-center justify-around px-1 py-2 z-50"
      style={{ boxShadow: "0 -4px 20px rgba(0,0,0,0.06)" }}>
      {navItems.map((item) => (
        <button
          key={item.key}
          className="flex flex-col items-center gap-0.5 px-2 py-1"
          onClick={() => navigate(item.path)}
        >
          <span className="text-base leading-none">{item.icon}</span>
          <span className={`text-xs ${active === item.key ? "text-blue-600 font-semibold" : "text-gray-400"}`}>
            {item.label}
          </span>
          {active === item.key && <div className="w-1 h-1 rounded-full bg-blue-600 mt-0.5" />}
        </button>
      ))}
    </div>
  );
}

// ==================== 数据驾驶舱主页 ====================
export function AdminDashboard() {
  const [, navigate] = useLocation();
  const data = mockDashboardData;

  const todayCards = [
    { label: "今日入场", value: data.todayStats.visitors.toLocaleString(), icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "投递总量", value: data.todayStats.applications.toLocaleString(), icon: FileText, color: "text-green-600", bg: "bg-green-50" },
    { label: "面试邀请", value: String(data.todayStats.interviews), icon: Briefcase, color: "text-purple-600", bg: "bg-purple-50" },
    { label: "发放Offer", value: String(data.todayStats.offers), icon: CheckCircle, color: "text-amber-600", bg: "bg-amber-50" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 头部 */}
      <div className="relative overflow-hidden" style={{ minHeight: 140 }}>
        <img src={DATA_DASHBOARD_BG} alt="数据背景" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-blue-900/70" />
        <div className="relative px-4 pt-3 pb-4">
          <div className="flex items-center justify-between mb-3">
            <div>
              <p className="text-blue-200 text-xs">招就处管理后台</p>
              <p className="text-white font-black text-lg">数据驾驶舱</p>
            </div>
            <div className="flex gap-2">
              <button
                className="relative p-2 rounded-full bg-white/20"
                onClick={() => navigate("/admin/alerts")}
              >
                <Bell size={16} className="text-white" />
                <span className="absolute top-0.5 right-0.5 w-2 h-2 bg-red-400 rounded-full" />
              </button>
              <button className="p-2 rounded-full bg-white/20" onClick={() => toast.info("系统设置")}>
                <Settings size={16} className="text-white" />
              </button>
            </div>
          </div>

          {/* 就业率进度 */}
          <div className="bg-white/10 rounded-2xl p-3">
            <div className="flex items-center justify-between mb-2">
              <span className="text-white text-xs font-medium">2026届就业率</span>
              <span className="text-white font-black text-lg" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                {data.employmentRate.current}%
              </span>
            </div>
            <div className="h-2 bg-white/20 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-green-400 to-emerald-500 transition-all duration-1000"
                style={{ width: `${data.employmentRate.current}%` }}
              />
            </div>
            <div className="flex justify-between mt-1.5 text-xs text-blue-200">
              <span>目标: {data.employmentRate.target}%</span>
              <span>去年: {data.employmentRate.lastYear}%</span>
            </div>
          </div>
        </div>
      </div>

      {/* 今日数据 */}
      <div className="px-4 -mt-2">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <p className="text-xs text-gray-500 mb-3 flex items-center gap-1">
            <Activity size={12} className="text-green-500" />
            今日实时数据
            <span className="ml-auto text-green-500 text-xs">● 实时更新</span>
          </p>
          <div className="grid grid-cols-4 gap-2">
            {todayCards.map((card) => (
              <div key={card.label} className={`${card.bg} rounded-xl p-2.5 text-center`}>
                <p className={`text-lg font-black ${card.color}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
                  {card.value}
                </p>
                <p className="text-xs text-gray-500 mt-0.5 leading-tight">{card.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 预警提示 */}
      {data.alerts.filter(a => a.urgent).length > 0 && (
        <div className="px-4 mt-3">
          <div
            className="bg-red-50 border border-red-200 rounded-2xl p-3 flex items-center gap-3 cursor-pointer"
            onClick={() => navigate("/admin/alerts")}
          >
            <AlertTriangle size={18} className="text-red-500 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-red-700 font-medium text-sm">{data.alerts[0].title}</p>
              <p className="text-red-500 text-xs mt-0.5 truncate">{data.alerts[0].desc}</p>
            </div>
            <ChevronRight size={14} className="text-red-400 flex-shrink-0" />
          </div>
        </div>
      )}

      {/* 本周投递趋势 */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-gray-800 text-sm">本周投递趋势</p>
            <span className="text-xs text-gray-400">简历投递量</span>
          </div>
          <div style={{ height: 120 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.weeklyApplications} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#9ca3af" }} />
                <YAxis tick={{ fontSize: 10, fill: "#9ca3af" }} />
                <Tooltip
                  contentStyle={{ fontSize: 12, borderRadius: 8, border: "none", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" }}
                />
                <Bar dataKey="count" fill="#1A56DB" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* 行业分布 */}
      <div className="px-4 mt-3">
        <div className="bg-white rounded-2xl p-4">
          <p className="font-bold text-gray-800 text-sm mb-3">热门行业分布</p>
          <div className="flex items-center gap-4">
            <div style={{ width: 100, height: 100 }}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={data.industryDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={28}
                    outerRadius={45}
                    dataKey="value"
                    strokeWidth={0}
                  >
                    {data.industryDistribution.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex-1 space-y-1.5">
              {data.industryDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: item.color }} />
                  <span className="text-xs text-gray-600 flex-1">{item.name}</span>
                  <span className="text-xs font-medium text-gray-800">{item.value}%</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* 专业就业率排行 */}
      <div className="px-4 mt-3 mb-4">
        <div className="bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-gray-800 text-sm">专业就业率排行</p>
            <button className="text-xs text-blue-600" onClick={() => navigate("/admin/reports")}>
              查看报表
            </button>
          </div>
          <div className="space-y-2.5">
            {data.topMajors.map((major, i) => (
              <div key={major.major}>
                <div className="flex items-center justify-between text-xs mb-1">
                  <div className="flex items-center gap-2">
                    <span className={`w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold ${i < 3 ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-500"}`}>
                      {i + 1}
                    </span>
                    <span className="text-gray-700">{major.major}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">{major.count}人</span>
                    <span className="font-bold text-gray-800">{major.rate}%</span>
                  </div>
                </div>
                <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden ml-7">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${major.rate}%`,
                      background: i < 3 ? "#1A56DB" : "#9ca3af"
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <AdminBottomNav active="dashboard" />
    </div>
  );
}

// ==================== 企业审核 ====================
export function CompanyReview() {
  const [, navigate] = useLocation();
  const [activeTab, setActiveTab] = useState("待审核");

  const companies = [
    { id: 1, name: "腾讯科技有限公司", industry: "互联网", submitDate: "2026-03-15", status: "待审核", contact: "李HR", jobCount: 8, warning: "" },
    { id: 2, name: "某某科技（深圳）有限公司", industry: "互联网", submitDate: "2026-03-14", status: "待审核", contact: "王HR", jobCount: 3, warning: "薪资异常" },
    { id: 3, name: "中国建设银行", industry: "金融", submitDate: "2026-03-13", status: "已通过", contact: "张HR", jobCount: 12, warning: "" },
    { id: 4, name: "XX传媒广告公司", industry: "广告", submitDate: "2026-03-12", status: "已拒绝", contact: "陈HR", jobCount: 1, warning: "资质不符" },
  ];

  const tabs = ["待审核", "已通过", "已拒绝", "全部"];
  const filteredCompanies = activeTab === "全部" ? companies : companies.filter(c => c.status === activeTab);

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="企业资质审核" dark onBack={() => navigate("/admin")} />
      </div>

      <div className="bg-white px-4 py-2 flex gap-4 overflow-x-auto" style={{ scrollbarWidth: "none" }}>
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`text-sm font-medium pb-2 border-b-2 transition-all flex-shrink-0 ${activeTab === tab ? "text-blue-600 border-blue-600" : "text-gray-400 border-transparent"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
            {tab === "待审核" && (
              <span className="ml-1 bg-red-500 text-white text-xs px-1.5 py-0.5 rounded-full">2</span>
            )}
          </button>
        ))}
      </div>

      <div className="px-4 py-3 space-y-3">
        {filteredCompanies.map((company) => (
          <div key={company.id} className="bg-white rounded-2xl p-4">
            <div className="flex items-start justify-between gap-2 mb-3">
              <div>
                <div className="flex items-center gap-2">
                  <p className="font-bold text-gray-800 text-sm">{company.name}</p>
                  {company.warning && (
                    <span className="bg-red-50 text-red-500 text-xs px-1.5 py-0.5 rounded-full flex items-center gap-0.5">
                      <AlertTriangle size={10} />
                      {company.warning}
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 mt-0.5">{company.industry} · 联系人：{company.contact}</p>
                <p className="text-xs text-gray-400 mt-0.5">提交时间：{company.submitDate}</p>
              </div>
              <span className={`text-xs px-2 py-1 rounded-full flex-shrink-0 ${
                company.status === "已通过" ? "bg-green-50 text-green-600" :
                company.status === "已拒绝" ? "bg-red-50 text-red-500" :
                "bg-amber-50 text-amber-600"
              }`}>
                {company.status}
              </span>
            </div>

            {company.status === "待审核" && (
              <div className="flex gap-2 pt-3 border-t border-gray-50">
                <button
                  className="flex-1 border border-gray-200 text-gray-600 text-xs py-2 rounded-xl flex items-center justify-center gap-1"
                  onClick={() => toast.info("查看营业执照")}
                >
                  <Eye size={12} />
                  查看资质
                </button>
                <button
                  className="flex-1 border border-red-200 text-red-500 text-xs py-2 rounded-xl flex items-center justify-center gap-1"
                  onClick={() => toast.error("已拒绝该企业申请")}
                >
                  <XCircle size={12} />
                  拒绝
                </button>
                <button
                  className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-xl font-medium flex items-center justify-center gap-1"
                  onClick={() => toast.success("已通过审核！")}
                >
                  <CheckCircle size={12} />
                  通过审核
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      <AdminBottomNav active="companies" />
    </div>
  );
}

// ==================== 预警中心 ====================
export function AlertCenter() {
  const [, navigate] = useLocation();
  const data = mockDashboardData;

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="预警中心" dark onBack={() => navigate("/admin")} />
      </div>

      <div className="px-4 py-4">
        {/* 预警统计 */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          {[
            { label: "紧急预警", count: 2, color: "text-red-500", bg: "bg-red-50" },
            { label: "一般预警", count: 1, color: "text-amber-600", bg: "bg-amber-50" },
            { label: "已处理", count: 8, color: "text-green-600", bg: "bg-green-50" },
          ].map((stat) => (
            <div key={stat.label} className={`${stat.bg} rounded-2xl p-3 text-center`}>
              <p className={`text-2xl font-black ${stat.color}`} style={{ fontFamily: "'Roboto Mono', monospace" }}>
                {stat.count}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* 预警列表 */}
        <div className="space-y-3">
          {data.alerts.map((alert) => (
            <div
              key={alert.id}
              className={`bg-white rounded-2xl p-4 border-l-4 ${
                alert.type === "error" ? "border-red-500" :
                alert.type === "warning" ? "border-amber-500" :
                "border-blue-500"
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="flex items-start gap-2 flex-1">
                  {alert.type === "error" ? (
                    <AlertCircle size={16} className="text-red-500 flex-shrink-0 mt-0.5" />
                  ) : alert.type === "warning" ? (
                    <AlertTriangle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                  ) : (
                    <Bell size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className="font-bold text-gray-800 text-sm">{alert.title}</p>
                    <p className="text-xs text-gray-600 mt-1 leading-relaxed">{alert.desc}</p>
                    <p className="text-xs text-gray-400 mt-1.5 flex items-center gap-1">
                      <Clock size={10} />
                      {alert.time}
                    </p>
                  </div>
                </div>
                {alert.urgent && (
                  <span className="bg-red-50 text-red-500 text-xs px-2 py-0.5 rounded-full flex-shrink-0">紧急</span>
                )}
              </div>
              <div className="flex gap-2 mt-3 pt-3 border-t border-gray-50">
                <button
                  className="flex-1 border border-gray-200 text-gray-600 text-xs py-2 rounded-xl"
                  onClick={() => toast.info("查看详情")}
                >
                  查看详情
                </button>
                <button
                  className="flex-1 bg-blue-600 text-white text-xs py-2 rounded-xl font-medium"
                  onClick={() => toast.success("已标记处理")}
                >
                  标记已处理
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 未就业学生预警 */}
        <div className="mt-4 bg-white rounded-2xl p-4">
          <div className="flex items-center justify-between mb-3">
            <p className="font-bold text-gray-800 text-sm">就业风险学生名单</p>
            <span className="bg-red-50 text-red-500 text-xs px-2 py-0.5 rounded-full">23人</span>
          </div>
          <div className="space-y-2">
            {["计算机学院 · 张同学 · 60天未投递", "金融学院 · 李同学 · 45天未投递", "管理学院 · 王同学 · 55天未投递"].map((item, i) => (
              <div key={i} className="flex items-center justify-between text-xs">
                <span className="text-gray-600">{item}</span>
                <button
                  className="text-blue-600 font-medium"
                  onClick={() => toast.success("已发送提醒通知")}
                >
                  发提醒
                </button>
              </div>
            ))}
          </div>
          <button
            className="w-full mt-3 border border-blue-200 text-blue-600 text-xs py-2.5 rounded-xl font-medium"
            onClick={() => toast.success("已批量发送提醒通知")}
          >
            批量发送就业提醒
          </button>
        </div>
      </div>

      <AdminBottomNav active="alerts" />
    </div>
  );
}

// ==================== 报表导出 ====================
export function ReportExport() {
  const [, navigate] = useLocation();

  const reports = [
    { id: 1, title: "2026届就业率分析报告", desc: "按院系、专业、性别等维度分析", icon: "📊", lastUpdate: "今日" },
    { id: 2, title: "校企合作成效报告", desc: "企业参与度、岗位质量、录用情况", icon: "🤝", lastUpdate: "本周" },
    { id: 3, title: "招聘会效果评估报告", desc: "入场人数、投递量、现场签约率", icon: "🎪", lastUpdate: "本月" },
    { id: 4, title: "AI工具使用情况报告", desc: "简历诊断、模拟面试使用统计", icon: "🤖", lastUpdate: "本月" },
    { id: 5, title: "行业薪资水平报告", desc: "各行业平均薪资对比分析", icon: "💰", lastUpdate: "本季度" },
  ];

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      <div className="gradient-header">
        <MiniAppHeader title="报表导出" dark onBack={() => navigate("/admin")} />
      </div>

      <div className="px-4 py-4">
        {/* 快速导出 */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-2xl p-4 mb-4">
          <p className="text-white font-bold text-sm mb-1">快速生成就业报告</p>
          <p className="text-blue-200 text-xs mb-3">AI自动汇总数据，一键生成专业报告</p>
          <button
            className="bg-white text-blue-600 text-sm px-4 py-2 rounded-xl font-bold flex items-center gap-2"
            onClick={() => toast.success("报告生成中...", { description: "预计10秒后完成" })}
          >
            <Download size={14} />
            生成本月综合报告
          </button>
        </div>

        {/* 报表列表 */}
        <div className="space-y-3">
          {reports.map((report) => (
            <div key={report.id} className="bg-white rounded-2xl p-4 flex items-center gap-3 card-hover cursor-pointer"
              onClick={() => toast.success(`${report.title}`, { description: "正在生成，请稍候..." })}>
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center flex-shrink-0 text-2xl">
                {report.icon}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-800 text-sm">{report.title}</p>
                <p className="text-xs text-gray-500 mt-0.5">{report.desc}</p>
                <p className="text-xs text-gray-400 mt-0.5">更新于：{report.lastUpdate}</p>
              </div>
              <button
                className="flex-shrink-0 bg-blue-50 text-blue-600 p-2 rounded-xl"
                onClick={(e) => { e.stopPropagation(); toast.success("开始下载"); }}
              >
                <Download size={16} />
              </button>
            </div>
          ))}
        </div>
      </div>

      <AdminBottomNav active="reports" />
    </div>
  );
}
