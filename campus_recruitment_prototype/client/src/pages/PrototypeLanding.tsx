// 原型展示主页 - 角色选择入口
// 面向高校招就处主任的产品原型演示入口

import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ChevronRight, Smartphone, Users, Building2, Shield, Zap, Star } from "lucide-react";

const HERO_BANNER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663154349754/LXG4ujSFH4dGmwCzLRLnxY/hero_banner-PyNufpAE9PzEe2JnnGCbdv.webp";

export default function PrototypeLanding() {
  const [, navigate] = useLocation();

  const roles = [
    {
      key: "student",
      title: "学生端",
      subtitle: "求职者视角",
      desc: "AI简历诊断、模拟面试、智能职位推荐、一键投递",
      icon: "👨‍🎓",
      color: "#1A56DB",
      bg: "from-blue-600 to-blue-500",
      path: "/student",
      features: ["AI简历诊断", "模拟面试舱", "人岗匹配", "投递追踪"],
    },
    {
      key: "enterprise",
      title: "企业端",
      subtitle: "招聘方视角",
      desc: "AI辅助写JD、简历AI初筛、宣讲会管理、在线沟通",
      icon: "🏢",
      color: "#0EA5E9",
      bg: "from-sky-500 to-cyan-500",
      path: "/enterprise",
      features: ["AI写职位JD", "简历AI初筛", "面试邀请", "宣讲会管理"],
    },
    {
      key: "admin",
      title: "管理端",
      subtitle: "招就处视角",
      desc: "数据驾驶舱、企业资质审核、就业预警、报表导出",
      icon: "🎓",
      color: "#10B981",
      bg: "from-emerald-600 to-teal-500",
      path: "/admin",
      features: ["数据驾驶舱", "企业审核", "预警系统", "报表导出"],
    },
  ];

  const highlights = [
    { icon: Zap, text: "AI核心驱动", desc: "大模型赋能全流程" },
    { icon: Smartphone, text: "小程序原生", desc: "微信生态无缝集成" },
    { icon: Star, text: "三端协同", desc: "学生/企业/学校联动" },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* 顶部Hero */}
      <div className="relative overflow-hidden" style={{ minHeight: 280 }}>
        <img src={HERO_BANNER} alt="校招平台" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-blue-900/80 to-blue-900/60" />
        <div className="relative px-6 pt-12 pb-8 text-center">
          <div className="inline-flex items-center gap-2 bg-white/20 rounded-full px-3 py-1.5 mb-4">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-white text-xs font-medium">产品原型 · 演示版本</span>
          </div>
          <h1 className="text-white font-black text-2xl leading-tight mb-2">
            校招智能平台
          </h1>
          <p className="text-blue-200 text-sm leading-relaxed max-w-xs mx-auto">
            AI驱动的高校一站式招聘服务平台<br />
            学生 · 企业 · 学校三端协同
          </p>
        </div>
      </div>

      {/* 核心亮点 */}
      <div className="px-4 -mt-4">
        <div className="bg-white rounded-2xl p-4 shadow-sm">
          <div className="grid grid-cols-3 gap-3">
            {highlights.map((h) => (
              <div key={h.text} className="text-center">
                <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center mx-auto mb-2">
                  <h.icon size={18} className="text-blue-600" />
                </div>
                <p className="text-xs font-bold text-gray-800">{h.text}</p>
                <p className="text-xs text-gray-500 mt-0.5">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 角色选择 */}
      <div className="px-4 mt-5">
        <p className="text-center text-xs text-gray-500 mb-4">
          选择角色，进入对应原型界面
        </p>
        <div className="space-y-3">
          {roles.map((role, i) => (
            <button
              key={role.key}
              className="w-full bg-white rounded-2xl overflow-hidden text-left card-hover shadow-sm"
              onClick={() => navigate(role.path)}
            >
              <div className={`bg-gradient-to-r ${role.bg} px-4 py-3 flex items-center justify-between`}>
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{role.icon}</span>
                  <div>
                    <p className="text-white font-bold text-base">{role.title}</p>
                    <p className="text-white/70 text-xs">{role.subtitle}</p>
                  </div>
                </div>
                <ChevronRight size={20} className="text-white/80" />
              </div>
              <div className="px-4 py-3">
                <p className="text-xs text-gray-600 mb-2">{role.desc}</p>
                <div className="flex flex-wrap gap-1.5">
                  {role.features.map((f) => (
                    <span key={f} className="bg-gray-50 text-gray-600 text-xs px-2 py-0.5 rounded-full">
                      {f}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 功能覆盖说明 */}
      <div className="px-4 mt-5 mb-8">
        <div className="bg-blue-50 rounded-2xl p-4">
          <p className="font-bold text-blue-800 text-sm mb-2">原型覆盖功能</p>
          <div className="grid grid-cols-2 gap-1.5">
            {[
              "AI简历诊断与评分",
              "数字人模拟面试",
              "人岗精准匹配",
              "AI辅助写职位JD",
              "简历AI初筛排序",
              "招聘会扫码签到",
              "就业数据驾驶舱",
              "企业资质审核",
              "就业风险预警",
              "多维报表导出",
            ].map((item) => (
              <div key={item} className="flex items-center gap-1.5 text-xs text-blue-700">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 flex-shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 版本信息 */}
      <div className="text-center pb-8">
        <p className="text-xs text-gray-400">校招智能平台 · 产品原型 v1.0</p>
        <p className="text-xs text-gray-400 mt-0.5">面向高校招就处主任演示使用</p>
      </div>
    </div>
  );
}
