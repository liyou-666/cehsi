// 小程序手机框架组件
// Design: 模拟微信小程序手机屏幕，375px宽度约束

import React from "react";
import { Signal, Wifi, Battery } from "lucide-react";

interface PhoneFrameProps {
  children: React.ReactNode;
  title?: string;
  showStatusBar?: boolean;
  statusBarDark?: boolean;
  className?: string;
}

export function PhoneFrame({ children, title, showStatusBar = true, statusBarDark = false, className = "" }: PhoneFrameProps) {
  return (
    <div className={`phone-frame ${className}`} style={{ width: 375, height: 812, flexShrink: 0 }}>
      {showStatusBar && (
        <div
          className={`flex items-center justify-between px-5 pt-3 pb-1 text-xs font-medium ${statusBarDark ? "text-white" : "text-gray-800"}`}
          style={{ fontSize: 12 }}
        >
          <span style={{ fontFamily: "'Roboto Mono', monospace", fontWeight: 600 }}>9:41</span>
          <div className="flex items-center gap-1">
            <Signal size={12} />
            <Wifi size={12} />
            <Battery size={12} />
          </div>
        </div>
      )}
      <div className="phone-screen" style={{ height: "calc(812px - 28px)", overflowY: "auto" }}>
        {children}
      </div>
    </div>
  );
}

export function MiniAppHeader({
  title,
  dark = false,
  onBack,
  rightAction,
}: {
  title: string;
  dark?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}) {
  return (
    <div
      className={`flex items-center justify-between px-4 py-3 ${dark ? "text-white" : "text-gray-800"}`}
      style={{ minHeight: 44 }}
    >
      {onBack ? (
        <button onClick={onBack} className="flex items-center gap-1 text-sm">
          <svg width="8" height="14" viewBox="0 0 8 14" fill="none">
            <path d="M7 1L1 7L7 13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>
      ) : (
        <div style={{ width: 24 }} />
      )}
      <span className="font-semibold text-base">{title}</span>
      <div style={{ minWidth: 24 }}>{rightAction}</div>
    </div>
  );
}
