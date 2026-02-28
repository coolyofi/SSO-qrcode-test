"use client";

import { useState } from "react";
import QRCodeView from "./QRCodeView";
import AccountView from "./AccountView";
import PhoneView from "./PhoneView";
import WorkWeChatView from "./WorkWeChatView";

type Tab = "qrcode" | "account" | "phone" | "workwechat";

const TABS: { key: Tab; label: string }[] = [
  { key: "qrcode", label: "扫码登录" },
  { key: "account", label: "账号登录" },
  { key: "phone", label: "手机号" },
  { key: "workwechat", label: "企微扫码" },
];

export default function SSOWindow() {
  const [activeTab, setActiveTab] = useState<Tab>("qrcode");

  return (
    <div className="window">
      {/* 左侧品牌区 */}
      <aside className="sidebar">
        <div>
          <div className="brand-title">统一认证中心</div>
          <p className="brand-desc">
            本页面为技术验证工具，测试三种二维码加载方式在当前环境下的兼容性：HTTPS 外链、Base64 内嵌与 Canvas 绘制。
            <br /><br />
            账号登录、手机号、企微扫码等选项为界面占位演示，不具备实际登录功能。
          </p>
        </div>
        <div className="footer-info">
          Security Verification v1.0
          <br />
          Jamf ADE / Enrollment Environment
        </div>
      </aside>

      {/* 右侧交互区 */}
      <main className="main-content">
        {/* 一级导航 */}
        <nav className="primary-tabs">
          {TABS.map(({ key, label }) => (
            <div
              key={key}
              className={`p-tab${activeTab === key ? " active" : ""}`}
              onClick={() => setActiveTab(key)}
            >
              {label}
            </div>
          ))}
        </nav>

        {/* 视图容器 */}
        <div className="view-container">
          {activeTab === "qrcode" && <QRCodeView />}
          {activeTab === "account" && <AccountView />}
          {activeTab === "phone" && <PhoneView />}
          {activeTab === "workwechat" && <WorkWeChatView />}
        </div>

        <div className="footer-note">
          扫码登录为核心验证模块，其余页面均为 UI 占位演示 · Security Verification v2.0
        </div>
      </main>
    </div>
  );
}
