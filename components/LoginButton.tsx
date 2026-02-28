"use client";

export default function LoginButton() {
  return (
    <a href="/auth/login" style={{ textDecoration: 'none' }}>
      <button className="btn-primary">登 录</button>
    </a>
  );
}
