"use client";

import { useState, useEffect, useRef } from "react";
import QRCode from "qrcode";

type Mode = "https" | "base64" | "canvas";

// HTTPS 模式：公开 API 动态生成 QR 码图片（测试外部 HTTPS 资源加载）
const HTTPS_QR_URL =
  "https://api.qrserver.com/v1/create-qr-code/?size=190x190&data=https%3A%2F%2Fapple.co%2F47KUj0q&format=png";

// Canvas / Base64 模式的目标 URL
const QR_TARGET_URL = "https://apple.co/47KUj0q";

const MODES: { key: Mode; label: string }[] = [
  { key: "https", label: "HTTPS 图片" },
  { key: "base64", label: "Base64 数据" },
  { key: "canvas", label: "Canvas 绘制" },
];

type StatusType = "checking" | "ok" | "fail";

export default function QRCodeView() {
  const [mode, setMode] = useState<Mode>("https");
  const [status, setStatus] = useState<StatusType>("checking");
  const [base64Src, setBase64Src] = useState<string>("");
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Base64 模式：用 qrcode 库生成 data URI
  useEffect(() => {
    QRCode.toDataURL(QR_TARGET_URL, {
      width: 190,
      margin: 1,
      color: { dark: "#000000", light: "#ffffff" },
    })
      .then((dataUrl) => setBase64Src(dataUrl))
      .catch(() => setBase64Src(""));
  }, []);

  // Canvas 模式：用 qrcode 库直接绘制到 canvas 元素
  useEffect(() => {
    const cvs = canvasRef.current;
    if (!cvs) return;
    QRCode.toCanvas(cvs, QR_TARGET_URL, {
      width: 190,
      margin: 1,
      color: { dark: "#000000", light: "#ffffff" },
    })
      .then(() => {
        if (mode === "canvas") setStatus("ok");
      })
      .catch(() => {
        if (mode === "canvas") setStatus("fail");
      });
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [canvasRef.current]);

  // 切换模式时重置状态
  useEffect(() => {
    if (mode === "canvas") {
      setStatus("ok"); // canvas 由 qrcode 库直接绘制，不依赖网络
    } else if (mode === "base64") {
      // base64Src 已生成时直接 OK，否则等待生成完成
      setStatus(base64Src ? "ok" : "checking");
    } else {
      setStatus("checking"); // https 等待 img onLoad / onError
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [mode]);

  // base64Src 生成（或切换到 base64 模式）后同步状态
  useEffect(() => {
    if (mode === "base64") {
      setStatus(base64Src ? "ok" : "fail");
    }
  }, [base64Src, mode]);

  const handleHttpsLoad = () => setStatus("ok");
  const handleHttpsError = () => setStatus("fail");
  const handleBase64Load = () => setStatus("ok");
  const handleBase64Error = () => setStatus("fail");

  const badgeClass =
    status === "ok"
      ? "badge badge-ok"
      : status === "fail"
      ? "badge badge-fail"
      : "badge badge-checking";

  const badgeText =
    status === "ok" ? "正常 (OK)" : status === "fail" ? "受限 (FAIL)" : "检查中…";

  const currentLabel = MODES.find((m) => m.key === mode)?.label ?? "";

  return (
    <section className="view active" id="view-qrcode">
      {/* 二级模式选择 */}
      <div className="test-modes">
        {MODES.map(({ key, label }) => (
          <button
            key={key}
            className={`m-tab${mode === key ? " active" : ""}`}
            onClick={() => setMode(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* QR 展示区 */}
      <div className="qr-wrapper">
        {/* HTTPS 图片：从外部 API 获取 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={HTTPS_QR_URL}
          alt="HTTPS QR"
          onLoad={handleHttpsLoad}
          onError={handleHttpsError}
          style={{
            width: "100%",
            height: "100%",
            display: mode === "https" ? "block" : "none",
            objectFit: "contain",
          }}
        />

        {/* Base64 图片：qrcode 库生成 data URI，测试 Data URI 协议 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={base64Src}
          alt="Base64 QR"
          onLoad={handleBase64Load}
          onError={handleBase64Error}
          style={{
            width: "100%",
            height: "100%",
            display: mode === "base64" ? "block" : "none",
            objectFit: "contain",
          }}
        />

        {/* Canvas：qrcode 库直接绘制，测试 Canvas 2D API */}
        <canvas
          ref={canvasRef}
          style={{
            width: "100%",
            height: "100%",
            display: mode === "canvas" ? "block" : "none",
            objectFit: "contain",
          }}
        />
      </div>

      {/* 状态提示 */}
      <p className="status-hint">
        当前模式:{" "}
        <span style={{ color: "#1d1d1f", fontWeight: 600 }}>{currentLabel}</span>
        <span className={badgeClass}>{badgeText}</span>
      </p>

      {/* 各模式说明 */}
      <p
        style={{
          marginTop: 10,
          fontSize: 11,
          color: "#aeaeb2",
          textAlign: "center",
          maxWidth: 320,
          lineHeight: 1.6,
        }}
      >
        {mode === "https" && "通过标准 HTTPS 请求从外部服务器加载 PNG 图片，验证当前环境能否正常访问公网资源。"}
        {mode === "base64" && "将 QR 码以 Base64 编码嵌入 Data URI，无需网络请求，验证当前环境是否支持内联 Data URI 协议渲染图片。"}
        {mode === "canvas" && "使用浏览器原生 Canvas 2D API 在本地绘制 QR 码，完全不依赖网络，验证前端绘图能力是否可用。"}
      </p>
    </section>
  );
}
