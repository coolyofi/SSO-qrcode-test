"use client";

import { useState } from "react";

export default function PhoneView() {
  const [sent, setSent] = useState(false);
  const [phone, setPhone] = useState("");
  const [code, setCode] = useState("");

  return (
    <section className="view active" id="view-phone">
      <h3 style={{ marginBottom: 20, fontSize: 18, fontWeight: 600 }}>手机快捷登录</h3>
      <div className="form-group phone-row">
        <input
          type="tel"
          className="input-field"
          placeholder="手机号码"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          style={{ flex: 1 }}
        />
        <button
          className="btn-inline"
          onClick={() => setSent(true)}
          disabled={sent}
        >
          {sent ? "已发送" : "获取验证码"}
        </button>
      </div>
      <div className="form-group">
        <input
          type="text"
          className="input-field"
          placeholder="验证码"
          value={code}
          onChange={(e) => setCode(e.target.value)}
        />
      </div>
      <button className="btn-primary">验证并登录</button>
    </section>
  );
}
