"use client";

import { useUser } from "@auth0/nextjs-auth0/client";

export default function Profile() {
  const { user, isLoading } = useUser();

  if (isLoading) return <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 14 }}>加载中...</p>;
  if (!user) return null;

  return (
    <div style={{ textAlign: 'center' }}>
      {user.picture && (
        <img
          src={user.picture}
          alt={user.name ?? "用户头像"}
          width={80}
          height={80}
          style={{ borderRadius: '50%', marginBottom: 12, border: '2px solid rgba(255,255,255,0.2)' }}
        />
      )}
      <p style={{ color: '#fff', fontWeight: 600, fontSize: 16, margin: '4px 0' }}>{user.name}</p>
      <p style={{ color: 'rgba(255,255,255,0.5)', fontSize: 13, margin: 0 }}>{user.email}</p>
    </div>
  );
}
