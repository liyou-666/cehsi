// 校招智能平台 · 产品原型
// Design: 政务数字化 × 科技感扁平设计（GovTech Flat）
// 主色: 皇家蓝 #1A56DB | 辅色: 天蓝 #0EA5E9 | 强调色: 翡翠绿 #10B981

import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch } from "wouter";
import ErrorBoundary from "./components/ErrorBoundary";
import { ThemeProvider } from "./contexts/ThemeContext";

// 原型入口
import PrototypeLanding from "./pages/PrototypeLanding";

// 学生端
import StudentHome from "./pages/student/StudentHome";
import ResumeDiagnosis from "./pages/student/ResumeDiagnosis";
import MockInterview from "./pages/student/MockInterview";
import {
  JobList,
  JobDetail,
  Applications,
  RecruitmentFair,
  ToolBox,
} from "./pages/student/JobsAndApplications";

// 企业端
import {
  EnterpriseHome,
  EnterpriseJobs,
  PublishJob,
  ResumeManagement,
  EnterpriseEvents,
} from "./pages/enterprise/EnterprisePages";

// 管理端
import {
  AdminDashboard,
  CompanyReview,
  AlertCenter,
  ReportExport,
} from "./pages/admin/AdminDashboard";

// 手机框架包装器
import { PhoneFrame } from "./components/PhoneFrame";

// 小程序模拟器包装组件
function MobileWrapper({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex" style={{ background: "linear-gradient(135deg, #0f172a 0%, #1e293b 50%, #0f172a 100%)" }}>
      {/* 左侧说明面板 */}
      <div className="hidden lg:flex flex-col justify-center px-12 flex-1 max-w-sm">
        <div className="mb-8">
          <div className="w-10 h-10 rounded-xl bg-blue-600 flex items-center justify-center mb-4">
            <span className="text-white text-lg">🎓</span>
          </div>
          <h2 className="text-white font-black text-2xl leading-tight mb-2">校招智能平台</h2>
          <p className="text-slate-400 text-sm leading-relaxed">面向高校招就处主任的产品原型演示，涵盖学生、企业、管理三端完整交互流程。</p>
        </div>
        <div className="space-y-3">
          {[
            { icon: "👨‍🎓", label: "学生端", desc: "AI简历诊断 · 模拟面试 · 智能推荐" },
            { icon: "🏢", label: "企业端", desc: "AI写JD · 简历初筛 · 宣讲会管理" },
            { icon: "📊", label: "管理端", desc: "数据大屏 · 预警系统 · 报表导出" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3 bg-white/5 rounded-xl p-3">
              <span className="text-xl">{item.icon}</span>
              <div>
                <p className="text-white text-sm font-medium">{item.label}</p>
                <p className="text-slate-400 text-xs">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="text-slate-600 text-xs mt-8">产品原型 v1.0 · 2026年3月</p>
      </div>

      {/* 中间手机框架 */}
      <div className="flex flex-col items-center justify-start py-8 px-4 flex-1">
        <div className="text-center mb-4">
          <p className="text-slate-300 text-xs font-medium">校招智能平台 · 小程序原型</p>
          <p className="text-slate-500 text-xs mt-0.5">模拟微信小程序界面 · 375px · 点击体验交互</p>
        </div>
        <PhoneFrame statusBarDark={false}>
          {children}
        </PhoneFrame>
      </div>

      {/* 右侧空白（平衡布局） */}
      <div className="hidden lg:block flex-1 max-w-sm" />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      {/* 原型入口 */}
      <Route path="/" component={() => <MobileWrapper><PrototypeLanding /></MobileWrapper>} />

      {/* 学生端 */}
      <Route path="/student" component={() => <MobileWrapper><StudentHome /></MobileWrapper>} />
      <Route path="/student/resume-diagnosis" component={() => <MobileWrapper><ResumeDiagnosis /></MobileWrapper>} />
      <Route path="/student/mock-interview" component={() => <MobileWrapper><MockInterview /></MobileWrapper>} />
      <Route path="/student/jobs" component={() => <MobileWrapper><JobList /></MobileWrapper>} />
      <Route path="/student/job/:id" component={({ params }) => <MobileWrapper><JobDetail id={Number(params.id)} /></MobileWrapper>} />
      <Route path="/student/applications" component={() => <MobileWrapper><Applications /></MobileWrapper>} />
      <Route path="/student/fair" component={() => <MobileWrapper><RecruitmentFair /></MobileWrapper>} />
      <Route path="/student/tools" component={() => <MobileWrapper><ToolBox /></MobileWrapper>} />

      {/* 企业端 */}
      <Route path="/enterprise" component={() => <MobileWrapper><EnterpriseHome /></MobileWrapper>} />
      <Route path="/enterprise/jobs" component={() => <MobileWrapper><EnterpriseJobs /></MobileWrapper>} />
      <Route path="/enterprise/jobs/publish" component={() => <MobileWrapper><PublishJob /></MobileWrapper>} />
      <Route path="/enterprise/resumes" component={() => <MobileWrapper><ResumeManagement /></MobileWrapper>} />
      <Route path="/enterprise/events" component={() => <MobileWrapper><EnterpriseEvents /></MobileWrapper>} />
      <Route path="/enterprise/profile" component={() => <MobileWrapper><EnterpriseHome /></MobileWrapper>} />

      {/* 管理端 */}
      <Route path="/admin" component={() => <MobileWrapper><AdminDashboard /></MobileWrapper>} />
      <Route path="/admin/companies" component={() => <MobileWrapper><CompanyReview /></MobileWrapper>} />
      <Route path="/admin/alerts" component={() => <MobileWrapper><AlertCenter /></MobileWrapper>} />
      <Route path="/admin/reports" component={() => <MobileWrapper><ReportExport /></MobileWrapper>} />
      <Route path="/admin/settings" component={() => <MobileWrapper><AdminDashboard /></MobileWrapper>} />

      <Route path="/404" component={NotFound} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider defaultTheme="light">
        <TooltipProvider>
          <Toaster position="top-center" richColors />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
