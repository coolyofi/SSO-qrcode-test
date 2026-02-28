export default function WorkWeChatView() {
  return (
    <section className="view active" id="view-workwechat">
      <div style={{ textAlign: "center", opacity: 0.6 }}>
        <div
          style={{
            width: 50,
            height: 50,
            background: "#f5f5f7",
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            margin: "0 auto 16px",
          }}
        >
          <svg
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#0071e3"
            strokeWidth="2"
          >
            <path d="M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L22 22" />
          </svg>
        </div>
        <p style={{ fontSize: 14, fontWeight: 600 }}>企业微信登录</p>
        <p style={{ fontSize: 12 }}>请使用企业微信 App 扫码</p>
        <div
          className="qr-wrapper"
          style={{ margin: "20px auto 0", borderStyle: "dashed" }}
        />
      </div>
    </section>
  );
}
