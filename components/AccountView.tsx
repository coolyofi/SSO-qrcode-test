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
      <button className="btn-primary">登 录</button>
    </section>
  );
}
