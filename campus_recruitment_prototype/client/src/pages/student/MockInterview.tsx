// 模拟面试页面
// Design: 数字人面试官 + 语音交互 + 实时反馈

import { useState } from "react";
import { useLocation } from "wouter";
import {
  Mic, MicOff, Video, VideoOff, Phone, ChevronRight,
  Clock, Star, MessageSquare, TrendingUp, Award,
  Play, RotateCcw, BookOpen
} from "lucide-react";
import { mockInterviewQuestions } from "@/lib/mockData";
import { toast } from "sonner";
import { MiniAppHeader } from "@/components/PhoneFrame";
import { StudentBottomNav } from "./StudentHome";

const AI_INTERVIEWER = "https://d2xsxph8kpxj0f.cloudfront.net/310519663154349754/LXG4ujSFH4dGmwCzLRLnxY/ai_interviewer-ZBmt6uC6rxN4kc5cCQtAGJ.webp";

type InterviewState = "select" | "ready" | "interviewing" | "result";

const interviewModes = [
  { id: "general", label: "通用面试", desc: "综合能力考察", icon: "💼", color: "#1A56DB" },
  { id: "stress", label: "压力面试", desc: "抗压能力测试", icon: "🔥", color: "#EF4444" },
  { id: "group", label: "无领导小组", desc: "团队协作模拟", icon: "👥", color: "#8B5CF6" },
  { id: "english", label: "英文面试", desc: "英语能力评估", icon: "🌏", color: "#10B981" },
];

export default function MockInterview() {
  const [, navigate] = useLocation();
  const [state, setState] = useState<InterviewState>("select");
  const [selectedMode, setSelectedMode] = useState("general");
  const [currentQ, setCurrentQ] = useState(0);
  const [isMicOn, setIsMicOn] = useState(true);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [timeLeft, setTimeLeft] = useState(120);
  const [isRecording, setIsRecording] = useState(false);

  const interviewScores = [
    { label: "逻辑性", score: 85, color: "#1A56DB" },
    { label: "专业度", score: 78, color: "#0EA5E9" },
    { label: "表达力", score: 92, color: "#10B981" },
    { label: "自信度", score: 70, color: "#F59E0B" },
  ];

  const handleStartInterview = () => {
    setState("interviewing");
    setIsRecording(true);
    toast.success("面试开始！", { description: "AI面试官已就位，请回答问题" });
  };

  const handleNextQuestion = () => {
    if (currentQ < mockInterviewQuestions.length - 1) {
      setCurrentQ(currentQ + 1);
      setTimeLeft(120);
    } else {
      setState("result");
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* 头部 */}
      <div className={state === "interviewing" ? "bg-gray-900" : "gradient-header"}>
        <MiniAppHeader
          title="AI模拟面试"
          dark
          onBack={() => {
            if (state === "interviewing") {
              toast.warning("确认结束面试？", { description: "当前进度将不会保存" });
            } else {
              navigate("/student");
            }
          }}
        />
      </div>

      {/* 选择模式 */}
      {state === "select" && (
        <div className="px-4 py-4">
          <div className="bg-white rounded-2xl overflow-hidden mb-4">
            <img src={AI_INTERVIEWER} alt="AI面试官" className="w-full h-44 object-cover object-top" />
            <div className="p-4">
              <p className="font-bold text-gray-800 text-base">选择面试模式</p>
              <p className="text-xs text-gray-500 mt-1">AI面试官将根据模式调整提问风格和评分标准</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            {interviewModes.map((mode) => (
              <button
                key={mode.id}
                className={`bg-white rounded-2xl p-4 text-left border-2 transition-all ${selectedMode === mode.id ? "border-blue-600 shadow-md" : "border-transparent"}`}
                onClick={() => setSelectedMode(mode.id)}
              >
                <span className="text-2xl">{mode.icon}</span>
                <p className="font-semibold text-gray-800 text-sm mt-2">{mode.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{mode.desc}</p>
                {selectedMode === mode.id && (
                  <div className="mt-2 w-4 h-4 rounded-full bg-blue-600 flex items-center justify-center ml-auto">
                    <div className="w-2 h-2 rounded-full bg-white" />
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* 真题库入口 */}
          <div
            className="bg-white rounded-2xl p-4 flex items-center gap-3 mb-4 cursor-pointer card-hover"
            onClick={() => toast.info("真题库", { description: "包含500+大厂历年真题" })}
          >
            <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
              <BookOpen size={18} className="text-amber-500" />
            </div>
            <div className="flex-1">
              <p className="font-medium text-gray-800 text-sm">大厂真题库</p>
              <p className="text-xs text-gray-500">500+ 历年真题，覆盖50+知名企业</p>
            </div>
            <ChevronRight size={16} className="text-gray-400" />
          </div>

          <button
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-base flex items-center justify-center gap-2"
            onClick={() => setState("ready")}
          >
            <Play size={18} />
            开始模拟面试
          </button>
        </div>
      )}

      {/* 准备页 */}
      {state === "ready" && (
        <div className="px-4 py-6">
          <div className="bg-white rounded-2xl p-5 mb-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full overflow-hidden">
                <img src={AI_INTERVIEWER} alt="面试官" className="w-full h-full object-cover object-top" />
              </div>
              <div>
                <p className="font-bold text-gray-800 text-sm">AI面试官 · 林晓华</p>
                <p className="text-xs text-gray-500">10年HR经验 · 互联网方向</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 text-sm text-blue-800 leading-relaxed">
              "您好！我是今天的面试官。本次面试共{mockInterviewQuestions.length}道题，每题限时2分钟。请保持摄像头开启，面试结束后我会给出详细反馈。准备好了吗？"
            </div>
          </div>

          {/* 设备检测 */}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <p className="font-semibold text-gray-800 text-sm mb-3">设备检测</p>
            <div className="space-y-2">
              {[
                { label: "摄像头", status: true },
                { label: "麦克风", status: true },
                { label: "网络连接", status: true },
              ].map((item) => (
                <div key={item.label} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{item.label}</span>
                  <span className={`flex items-center gap-1 text-xs ${item.status ? "text-green-600" : "text-red-500"}`}>
                    <div className={`w-2 h-2 rounded-full ${item.status ? "bg-green-500" : "bg-red-500"}`} />
                    {item.status ? "正常" : "异常"}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <button
            className="w-full bg-blue-600 text-white py-4 rounded-2xl font-bold text-base"
            onClick={handleStartInterview}
          >
            进入面试间
          </button>
        </div>
      )}

      {/* 面试中 */}
      {state === "interviewing" && (
        <div className="bg-gray-900 min-h-screen pb-0">
          {/* 视频区域 */}
          <div className="relative" style={{ height: 260 }}>
            {/* AI面试官 */}
            <div className="absolute inset-0">
              <img src={AI_INTERVIEWER} alt="AI面试官" className="w-full h-full object-cover object-top" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-900/60" />
            </div>
            {/* 学生摄像头（小窗） */}
            <div className="absolute bottom-3 right-3 w-20 h-28 rounded-xl overflow-hidden border-2 border-white/30 bg-gray-800">
              {isVideoOn ? (
                <div className="w-full h-full bg-gradient-to-b from-gray-700 to-gray-800 flex items-center justify-center">
                  <span className="text-2xl">😊</span>
                </div>
              ) : (
                <div className="w-full h-full bg-gray-800 flex items-center justify-center">
                  <VideoOff size={16} className="text-gray-400" />
                </div>
              )}
            </div>
            {/* 录制指示 */}
            {isRecording && (
              <div className="absolute top-3 left-3 flex items-center gap-1.5 bg-red-500/80 px-2 py-1 rounded-full">
                <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                <span className="text-white text-xs font-medium">REC</span>
              </div>
            )}
            {/* 进度 */}
            <div className="absolute top-3 right-3 bg-black/50 px-2 py-1 rounded-full">
              <span className="text-white text-xs">{currentQ + 1}/{mockInterviewQuestions.length}</span>
            </div>
          </div>

          {/* 问题区 */}
          <div className="px-4 py-4">
            <div className="bg-gray-800 rounded-2xl p-4 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-gray-400">第{currentQ + 1}题 · {mockInterviewQuestions[currentQ].category}</span>
                <div className="flex items-center gap-1 text-amber-400">
                  <Clock size={12} />
                  <span className="text-xs font-mono">{Math.floor(timeLeft / 60)}:{String(timeLeft % 60).padStart(2, "0")}</span>
                </div>
              </div>
              <p className="text-white text-sm leading-relaxed font-medium">
                {mockInterviewQuestions[currentQ].question}
              </p>
              <div className="mt-3 bg-blue-900/40 rounded-xl p-2.5">
                <p className="text-blue-300 text-xs">
                  💡 提示：{mockInterviewQuestions[currentQ].tips}
                </p>
              </div>
            </div>

            {/* 控制按钮 */}
            <div className="flex items-center justify-between">
              <div className="flex gap-3">
                <button
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${isMicOn ? "bg-gray-700" : "bg-red-500"}`}
                  onClick={() => setIsMicOn(!isMicOn)}
                >
                  {isMicOn ? <Mic size={18} className="text-white" /> : <MicOff size={18} className="text-white" />}
                </button>
                <button
                  className={`w-12 h-12 rounded-full flex items-center justify-center ${isVideoOn ? "bg-gray-700" : "bg-red-500"}`}
                  onClick={() => setIsVideoOn(!isVideoOn)}
                >
                  {isVideoOn ? <Video size={18} className="text-white" /> : <VideoOff size={18} className="text-white" />}
                </button>
              </div>
              <button
                className="bg-blue-600 text-white px-6 py-3 rounded-2xl text-sm font-medium"
                onClick={handleNextQuestion}
              >
                {currentQ < mockInterviewQuestions.length - 1 ? "下一题 →" : "结束面试"}
              </button>
              <button
                className="w-12 h-12 rounded-full bg-red-500 flex items-center justify-center"
                onClick={() => setState("result")}
              >
                <Phone size={18} className="text-white rotate-[135deg]" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 面试结果 */}
      {state === "result" && (
        <div className="px-4 py-4">
          {/* 总体评分 */}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <div className="text-center mb-4">
              <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center mx-auto mb-2">
                <Award size={28} className="text-white" />
              </div>
              <p className="font-bold text-gray-800 text-base">面试完成！</p>
              <p className="text-xs text-gray-500 mt-1">综合表现评分</p>
              <div className="text-4xl font-black text-blue-600 mt-2" style={{ fontFamily: "'Roboto Mono', monospace" }}>
                83
              </div>
              <div className="flex justify-center gap-0.5 mt-1">
                {[1,2,3,4].map((i) => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
                <Star size={14} className="text-gray-300" />
              </div>
            </div>

            {/* 各维度 */}
            <div className="grid grid-cols-2 gap-3">
              {interviewScores.map((item) => (
                <div key={item.label} className="bg-gray-50 rounded-xl p-3 text-center">
                  <div className="text-2xl font-bold mb-1" style={{ color: item.color, fontFamily: "'Roboto Mono', monospace" }}>
                    {item.score}
                  </div>
                  <p className="text-xs text-gray-500">{item.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* 改进建议 */}
          <div className="bg-white rounded-2xl p-4 mb-4">
            <div className="flex items-center gap-2 mb-3">
              <TrendingUp size={16} className="text-blue-600" />
              <p className="font-bold text-gray-800 text-sm">改进建议</p>
            </div>
            <div className="space-y-2">
              {[
                "回答第2题时逻辑结构可以更清晰，建议使用STAR法则组织语言",
                "语速偏快，建议放慢至每分钟150字左右，给面试官思考时间",
                "可以更多使用量化数据支撑观点，如'提升了30%效率'",
              ].map((tip, i) => (
                <div key={i} className="flex items-start gap-2 text-xs text-gray-600">
                  <span className="w-5 h-5 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center flex-shrink-0 font-medium text-xs">
                    {i + 1}
                  </span>
                  {tip}
                </div>
              ))}
            </div>
          </div>

          {/* 操作 */}
          <div className="flex gap-3">
            <button
              className="flex-1 border border-blue-600 text-blue-600 text-sm py-3 rounded-xl font-medium flex items-center justify-center gap-2"
              onClick={() => setState("select")}
            >
              <RotateCcw size={16} />
              再练一次
            </button>
            <button
              className="flex-1 bg-blue-600 text-white text-sm py-3 rounded-xl font-medium flex items-center justify-center gap-2"
              onClick={() => toast.success("报告已保存")}
            >
              <MessageSquare size={16} />
              查看详细报告
            </button>
          </div>
        </div>
      )}

      {state !== "interviewing" && <StudentBottomNav active="tools" />}
    </div>
  );
}
