"use client";

import { useState } from "react";

export default function AccountView() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  return (
    <section className="view active" id="view-account">
      <h3 style={{ marginBottom: 20, fontSize: 18, fontWeight: 600 }}>欢迎登录</h3>
      <div className="form-group">
        <input
          type="text"
          className="input-field"
          placeholder="用户名"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
      </div>
      <div className="form-group">
        <input
          type="password"
          className="input-field"
          placeholder="密码"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
      </div>
      {/* 使用 Auth0 完成真实登录 */}
      <a href="/auth/login" style={{ display: 'block', textDecoration: 'none' }}>
        <button className="btn-primary" style={{ width: '100%', cursor: 'pointer' }}>登 录</button>
      </a>
      <p style={{ fontSize: 12, color: 'rgba(255,255,255,0.35)', textAlign: 'center', marginTop: 12 }}>
        将跳转至 Auth0 统一认证完成登录
      </p>
    </section>
  );
}
