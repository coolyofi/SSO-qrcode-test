"use client";

export default function LogoutButton() {
  return (
    <a
      href="/auth/logout"
      style={{
        display: 'inline-block',
        padding: '10px 32px',
        background: 'rgba(255,255,255,0.1)',
        border: '1px solid rgba(255,255,255,0.2)',
        borderRadius: 8,
        color: '#fff',
        textDecoration: 'none',
        fontSize: 14,
      }}
    >
      退出登录
    </a>
  );
}
