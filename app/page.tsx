import { auth0 } from "@/lib/auth0";
import SSOWindow from "@/components/SSOWindow";

export default async function Home() {
  const session = await auth0.getSession();
  const user = session?.user;

  if (user) {
    return (
      <div style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)',
      }}>
        <div style={{
          background: 'rgba(255,255,255,0.05)',
          border: '1px solid rgba(255,255,255,0.12)',
          borderRadius: 16,
          padding: '48px 56px',
          textAlign: 'center',
          backdropFilter: 'blur(12px)',
          maxWidth: 420,
          width: '90%',
        }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>✅</div>
          <h2 style={{ color: '#fff', fontSize: 24, fontWeight: 700, marginBottom: 8 }}>
            登录成功
          </h2>
          <p style={{ color: 'rgba(255,255,255,0.7)', fontSize: 15, marginBottom: 4 }}>
            欢迎，<strong style={{ color: '#7ec8e3' }}>{user.name || user.email}</strong>
          </p>
          <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: 13, marginBottom: 32 }}>
            {user.email}
          </p>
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
              transition: 'background 0.2s',
            }}
          >
            退出登录
          </a>
        </div>
      </div>
    );
  }

  return <SSOWindow />;
}
