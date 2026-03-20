// 简历诊断页面
// Design: 左侧简历预览 + 右侧AI分析报告，雷达图评分

import { useState } from "react";
import { useLocation } from "wouter";
import {
  Upload, Zap, AlertCircle, AlertTriangle, Info,
  CheckCircle, ChevronRight, RotateCcw, Download,
  Star, TrendingUp
} from "lucide-react";
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from "recharts";
import { mockResumeScore } from "@/lib/mockData";
import { toast } from "sonner";
import { MiniAppHeader } from "@/components/PhoneFrame";
import { StudentBottomNav } from "./StudentHome";

const RESUME_ANALYSIS_IMG = "https://d2xsxph8kpxj0f.cloudfront.net/310519663154349754/LXG4ujSFH4dGmwCzLRLnxY/resume_analysis-dbYY8qgn2W3zVNk7Wkr4vk.webp";

type DiagnosisState = "upload" | "analyzing" | "result";

export default function ResumeDiagnosis() {
  const [, navigate] = useLocation();
  const [state, setState] = useState<DiagnosisState>("upload");
  const [progress, setProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const radarData = mockResumeScore.dimensions.map((d) => ({
    subject: d.name,
    score: d.score,
    fullMark: 100,
  }));

  const handleUpload = () => {
    setState("analyzing");
    let p = 0;
    const interval = setInterval(() => {
      p += Math.random() * 15;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setTimeout(() => setState("result"), 500);
      }
      setProgress(Math.min(p, 100));
    }, 300);
  };

  const suggestionIcon = (type: string) => {
    if (type === "error") return <AlertCircle size={14} className="text-red-500 flex-shrink-0 mt-0.5" />;
    if (type === "warning") return <AlertTriangle size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />;
    return <Info size={14} className="text-blue-500 flex-shrink-0 mt-0.5" />;
  };

  const suggestionBg = (type: string) => {
    if (type === "error") return "bg-red-50 border-red-100";
    if (type === "warning") return "bg-amber-50 border-amber-100";
    return "bg-blue-50 border-blue-100";
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 头部 */}
      <div className="gradient-header">
        <MiniAppHeader
          title="AI简历诊断"
          dark
          onBack={() => navigate("/student")}
          rightAction={
            state === "result" ? (
              <button onClick={() => setState("upload")} className="text-white/80">
                <RotateCcw size={16} />
              </button>
            ) : undefined
          }
        />
      </div>

      {/* 上传状态 */}
      {state === "upload" && (
        <div className="px-4 py-6">
          {/* 功能说明 */}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center">
                <Zap size={18} className="text-white" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">AI智能简历诊断</p>
                <p className="text-xs text-gray-500">基于大模型深度分析，10秒生成报告</p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {["内容完整度评分", "关键词匹配分析", "排版规范检测", "针对性优化建议"].map((item) => (
                <div key={item} className="flex items-center gap-2 text-xs text-gray-600">
                  <CheckCircle size={12} className="text-green-500" />
                  {item}
                </div>
              ))}
            </div>
          </div>

          {/* 上传区域 */}
          <div
            className="border-2 border-dashed border-blue-300 rounded-2xl p-8 text-center bg-blue-50/50 cursor-pointer"
            onClick={handleUpload}
          >
            <div className="w-16 h-16 rounded-2xl bg-blue-100 flex items-center justify-center mx-auto mb-3">
              <Upload size={28} className="text-blue-600" />
            </div>
            <p className="font-semibold text-gray-800 text-sm mb-1">上传简历文件</p>
            <p className="text-xs text-gray-500 mb-4">支持 PDF / Word 格式，最大 10MB</p>
            <button className="bg-blue-600 text-white text-sm px-6 py-2.5 rounded-xl font-medium">
              选择文件
            </button>
          </div>

          {/* 示例报告预览 */}
          <div className="mt-4">
            <p className="text-xs text-gray-500 text-center mb-3">或查看示例诊断报告</p>
            <div
              className="bg-white rounded-2xl overflow-hidden cursor-pointer card-hover"
              onClick={handleUpload}
            >
              <img src={RESUME_ANALYSIS_IMG} alt="示例报告" className="w-full h-32 object-cover object-top" />
              <div className="p-3 flex items-center justify-between">
                <span className="text-sm font-medium text-gray-700">查看示例诊断报告</span>
                <ChevronRight size={16} className="text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 分析中 */}
      {state === "analyzing" && (
        <div className="px-4 py-12 flex flex-col items-center">
          <div className="relative w-24 h-24 mb-6">
            <div className="absolute inset-0 rounded-full border-4 border-blue-100" />
            <div
              className="absolute inset-0 rounded-full border-4 border-blue-600 border-t-transparent animate-spin"
              style={{ animationDuration: "1s" }}
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-blue-600 font-bold text-lg" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                {Math.round(progress)}%
              </span>
            </div>
          </div>
          <p className="font-bold text-gray-800 text-base mb-2">AI正在分析中...</p>
          <div className="space-y-1 text-center">
            {[
              { label: "解析简历结构", done: progress > 20 },
              { label: "提取关键词信息", done: progress > 45 },
              { label: "匹配行业标准", done: progress > 70 },
              { label: "生成优化建议", done: progress > 90 },
            ].map((step) => (
              <div key={step.label} className={`flex items-center gap-2 text-xs justify-center ${step.done ? "text-green-600" : "text-gray-400"}`}>
                {step.done ? <CheckCircle size={12} /> : <div className="w-3 h-3 rounded-full border border-gray-300" />}
                {step.label}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 诊断结果 */}
      {state === "result" && (
        <div className="px-4 py-4">
          {/* 总分 */}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs text-gray-500 mb-1">综合评分</p>
                <div className="flex items-end gap-2">
                  <span className="text-4xl font-black text-blue-600" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                    {mockResumeScore.total}
                  </span>
                  <span className="text-gray-400 text-sm mb-1">/100</span>
                </div>
                <div className="flex items-center gap-1 mt-1">
                  {[1,2,3,4].map((i) => <Star key={i} size={12} className="text-amber-400 fill-amber-400" />)}
                  <Star size={12} className="text-gray-300" />
                  <span className="text-xs text-gray-500 ml-1">良好</span>
                </div>
              </div>
              <div style={{ width: 120, height: 120 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={radarData}>
                    <PolarGrid stroke="#e5e7eb" />
                    <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: "#6b7280" }} />
                    <Radar
                      name="评分"
                      dataKey="score"
                      stroke="#1A56DB"
                      fill="#1A56DB"
                      fillOpacity={0.2}
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* 各维度分数 */}
            <div className="space-y-2">
              {mockResumeScore.dimensions.map((dim) => (
                <div key={dim.name}>
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="text-gray-600">{dim.name}</span>
                    <span className="font-semibold text-gray-800">{dim.score}</span>
                  </div>
                  <div className="h-1.5 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-1000"
                      style={{
                        width: `${dim.score}%`,
                        background: dim.score >= 85 ? "#10B981" : dim.score >= 70 ? "#1A56DB" : "#F59E0B"
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 优化建议 */}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={16} className="text-blue-600" />
              <p className="font-bold text-gray-800 text-sm">优化建议</p>
              <span className="ml-auto bg-red-50 text-red-500 text-xs px-2 py-0.5 rounded-full">
                {mockResumeScore.suggestions.length}条
              </span>
            </div>
            <div className="space-y-3">
              {mockResumeScore.suggestions.map((s, i) => (
                <div
                  key={i}
                  className={`rounded-xl p-3 border ${suggestionBg(s.type)} cursor-pointer`}
                  onClick={() => setActiveSection(activeSection === s.section ? null : s.section)}
                >
                  <div className="flex items-start gap-2">
                    {suggestionIcon(s.type)}
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-semibold text-gray-700">{s.section}</span>
                        <ChevronRight
                          size={12}
                          className={`text-gray-400 transition-transform ${activeSection === s.section ? "rotate-90" : ""}`}
                        />
                      </div>
                      <p className="text-xs text-gray-600 mt-1 leading-relaxed">{s.text}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 操作按钮 */}
          <div className="flex gap-3">
            <button
              className="flex-1 border border-blue-600 text-blue-600 text-sm py-3 rounded-xl font-medium flex items-center justify-center gap-2"
              onClick={() => toast.success("报告已保存")}
            >
              <Download size={16} />
              保存报告
            </button>
            <button
              className="flex-1 bg-blue-600 text-white text-sm py-3 rounded-xl font-medium flex items-center justify-center gap-2"
              onClick={() => toast.success("一键优化已启动", { description: "AI正在重写您的简历..." })}
            >
              <Zap size={16} />
              一键优化
            </button>
          </div>
        </div>
      )}

      <StudentBottomNav active="tools" />
    </div>
  );
}
