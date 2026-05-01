# CertiVault

CertiVault 是一款致力於取代傳統紙本證明的手機/平板應用程式。透過區塊鏈與 W3C Verifiable Credentials 技術，我們讓證書發行方能自由定義內容，同時確保每一份證書都具有不可偽造性與永久追蹤性。

## 技術架構

| 層次 | 技術 |
|------|------|
| 前端框架 | [Solid.js](https://www.solidjs.com/) — Zero Virtual DOM, 60fps 細粒度響應 |
| 樣式系統 | [UnoCSS](https://unocss.dev/) — 原子化 CSS，深色模式 |
| 原生橋接 | [Tauri v2](https://tauri.app/) — Rust ↔ JavaScript 命令橋 |
| 後端邏輯 | Rust + SHA-256 (sha2 crate) — 不可偽造的數位指紋 |

## 功能特色

- **Collection Gallery** — 集郵冊式證書列表，卡片動畫流暢
- **Certificate Detail** — 精美視覺卡片 + 發行方自訂標題與長篇描述
- **Cryptographic Verification** — 每張證書開啟時自動呼叫 Rust 後端，生成 SHA-256 指紋
- **Verified Badge** — 動態驗證徽章，顯示真偽狀態
- **`createNativeCommand` Primitive** — 包裝 Tauri `invoke` 的 Solid Signal 原語
- **Dark Mode + Safe Area** — UnoCSS 深色介面，行動端安全區域處理

## 專案結構

```
CertiVault/
├── src/                          # Solid.js 前端
│   ├── index.tsx                 # 入口
│   ├── App.tsx                   # Signal-based 路由
│   ├── index.css                 # 全域樣式
│   ├── data/
│   │   └── certificates.ts       # 範例證書資料 (JSON 格式)
│   ├── primitives/
│   │   └── createNativeCommand.ts # Tauri invoke 包裝原語
│   ├── components/
│   │   ├── CertificateCard.tsx   # Gallery 卡片
│   │   └── VerifiedBadge.tsx     # 動態驗證徽章
│   └── pages/
│       ├── GalleryPage.tsx       # 證書列表頁
│       └── DetailPage.tsx        # 證書詳情 + 驗證頁
├── src-tauri/                    # Rust 後端
│   ├── src/
│   │   ├── main.rs               # Tauri 入口
│   │   └── lib.rs                # sign_certificate / verify_certificate 命令
│   ├── Cargo.toml
│   ├── build.rs
│   └── tauri.conf.json
├── public/
│   └── vault.svg
├── index.html
├── vite.config.ts
├── uno.config.ts
└── package.json
```

## 開發

### 環境需求

- Node.js 20+
- Rust 1.77+
- Tauri CLI v2

### 安裝依賴

```bash
npm install
```

### 開發模式（純前端）

```bash
npm run dev
```

瀏覽器模式下，Rust 命令會自動切換至模擬實作（FNV-1a Hash），讓前端開發不需要啟動 Tauri。

### 開發模式（Tauri）

```bash
npm run tauri dev
```

### 建構

```bash
npm run tauri build
```

### Rust 單元測試

```bash
cd src-tauri
cargo test
```

## Rust 驗證邏輯

`src-tauri/src/lib.rs` 中實作了兩個 Tauri Command：

```rust
// 簽發：為證書元資料生成 SHA-256 指紋
#[tauri::command]
pub fn sign_certificate(meta: CertificateMeta) -> VerifyResponse

// 驗證：重新計算指紋，確認資料未被篡改
#[tauri::command]
pub fn verify_certificate(meta: CertificateMeta) -> VerifyResponse
```

標準化字串格式：`{title}|{description}|{recipient}|{issuer}|{issued_at}`

任何欄位遭到篡改，SHA-256 指紋將完全不同，偽造行為立即可被偵測。

