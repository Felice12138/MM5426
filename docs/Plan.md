# Petally — Development Plan

> Design-to-development handoff. All progress tracked via this file and `.sdd/tasks.json` (generated at dev start).

---

## 一、功能清单总览

| 序号 | 功能名称 | 一句话描述 | 对应页面 | 优先级 | 状态 |
|------|---------|-----------|---------|--------|------|
| F01 | Brand Landing | 独立 Hero + Connect Wallet | P00 Landing | MVP | 待开发 |
| F02 | App Shell | 侧栏、Header、路由守卫 | P01–P04 | MVP | 待开发 |
| F03 | Wallet Adapter | 连接/断开/Network Guard | P00, P01 | MVP | 待开发 |
| F04 | Demo Mode & Persona | 模拟模式与角色切换 UI | 全局 | MVP | 待开发 |
| F05 | Health Passport Card | 凭证卡视觉锚点 | P02 | MVP | 待开发 |
| F06 | Register Pet | PetRegistry 注册 | P02 | MVP | 待开发 |
| F07 | Read Pet Identity | 读取宠物身份 | P02 | MVP | 待开发 |
| F08 | Grant Access | AccessControl 授权 | P02 | MVP | 待开发 |
| F09 | Read Access Status | 授权列表 | P02 | MVP | 待开发 |
| F10 | Submit AI Alert Proof | AI 预警证明 | P03 | MVP | 待开发 |
| F11 | Submit Medical Proof | 医疗记录证明 | P03 | MVP | 待开发 |
| F12 | Verify Proof | 证明验证 Match/Mismatch | P03 | MVP | 待开发 |
| F13 | Proof History | 证明历史 Timeline | P03 | MVP | 待开发 |
| F14 | Distribute Reward | 发放 $PET | P04 | MVP | 待开发 |
| F15 | Reward History | 奖励历史表格 | P04 | MVP | 待开发 |
| F16 | Tx Feedback | 统一交易状态组件 | P02–P04 | MVP | 待开发 |
| F17 | Hash Service | SHA-256 可替换哈希 | P02, P03 | MVP | 待开发 |
| F18 | Demo Path Guide | 8 步演示指引 | P01 | MVP | 待开发 |
| F19 | Live Chain Integration | PowerBlocks + 真实 ABI 联调 | 全局 | MVP | 待开发 |

---

## 二、数据契约摘要

完整业务数据契约见 `docs/PRD.md` §6。  
统一响应格式与服务接口见 **`docs/api-contracts.md`（唯一权威源）**。

关键实体：`PetProfile`, `PetIdentity`, `AccessGrant`, `HealthProof`, `VerificationResult`, `RewardRecord`, `TxUiState`.

---

## 二点五、外部服务与测试权限清单

> V1 无传统后端。真实 Key 只进 `frontend/.env`，不写入 docs。

| 服务 | 用途 | 配置项字段 | MVP 必需 | Tester 完整联调权限 | 缺失时策略 | 状态 |
|------|------|------------|----------|--------------------|------------|------|
| PowerBlocks | 链读写 | `VITE_CHAIN_ID`, `VITE_RPC_URL`, `VITE_EXPLORER_URL` | 联调阶段必需 | RPC 访问 + 测试网原生币 | UI + Mock Adapter 继续开发 | **降级 Mock 开发** |
| PetRegistry 合约 | 注册/读身份 | `VITE_PET_REGISTRY_ADDRESS` + ABI JSON | 联调阶段必需 | 部署地址 + 测试钱包 | MockContractService | **降级 Mock 开发** |
| AccessControl 合约 | 授权/读状态 | `VITE_ACCESS_CONTROL_ADDRESS` + ABI | 联调阶段必需 | 同上 | MockContractService | **降级 Mock 开发** |
| HealthProof 合约 | 证明/验证/历史 | `VITE_HEALTH_PROOF_ADDRESS` + ABI | 联调阶段必需 | 同上 | MockContractService | **降级 Mock 开发** |
| Reward 合约 | 发奖/历史 | `VITE_REWARD_ADDRESS` + ABI | 联调阶段必需 | Admin 测试钱包 | MockContractService | **降级 Mock 开发** |
| Browser Wallet | 签名 | Wallet Adapter (MetaMask 暂定) | 是 | 浏览器扩展或 Demo Adapter | Demo Mode | **Adapter + Demo Mode** |
| Hash Service | 哈希计算 | 内置 SHA-256 规则 (PRD §5.3) | 是 | 无需 Key | SHA-256 Mock | **Mock Service 已定义** |
| LLM / AI | 健康分析 | 无 | 否 | 不需要 | 浏览器 AIMockService | **Mock** |
| Backend / DB / IPFS | — | 无 | 否 | — | 不包含 | **Not included** |

---

## 三、前端开发清单

### 前端技术选型

| 层级 | 选择 | 说明 |
|------|------|------|
| 框架 | React 18 | 业务 Web App |
| 语言 | TypeScript | 全量类型化 |
| 构建 | Vite | dev/build/env |
| 路由 | react-router-dom v6 | 5 页 + `/app` 守卫 |
| 状态 | Zustand | wallet, tx, demo, session |
| Web3 | wagmi v2 + viem | Wallet Adapter 底层 |
| 组件库 | Ant Design 5 | 主题覆盖 Design Spec tokens |
| 字体 | DM Sans + IBM Plex Mono | Google Fonts |
| 工程化 | ESLint + Prettier + tsc + build | 自动验收 |

| 序号 | 页面 | 路由 | 涉及功能 | Mock 数据来源 | 状态 |
|------|------|------|---------|--------------|------|
| P00 | Landing | `/` | F01, F03 | WalletAdapter Demo | 待开发 |
| P01 | Home | `/app` | F02, F03, F04, F18 | 静态 demo steps | 待开发 |
| P02 | Pet & Access | `/app/pet-access` | F05–F09, F16, F17 | api-contracts PetRegistry + AccessControl | 待开发 |
| P03 | Health Proof | `/app/health-proof` | F10–F13, F16, F17 | api-contracts HealthProof + AIMock | 待开发 |
| P04 | Reward | `/app/reward` | F14–F15, F16 | api-contracts Reward | 待开发 |

### 前端目录结构（建议）

```text
frontend/
├── src/
│   ├── pages/
│   ├── components/
│   ├── services/wallet/
│   ├── services/contracts/
│   ├── services/hash/
│   ├── services/mock/
│   ├── stores/
│   ├── config/
│   └── types/
├── .env.example
└── package.json
```

### 前端自动验收标准

- [ ] 5 页 UI 与 `docs/prototypes/` 一致（English, Direction C）
- [ ] Health Passport Card 达到演示级视觉
- [ ] `VITE_USE_MOCK=true` 下全流程可交互
- [ ] Mock 数据格式与 `api-contracts.md` 一致
- [ ] Demo Mode 无假 Explorer 链接
- [ ] typecheck + lint + build 通过
- [ ] Agent/Tester 自动验收通过

### 用户门禁

Mock 前端完成后 → 用户验收 UI/UX → 再接入真实 ABI（F19）。

---

## 四、后端开发清单

**V1 无后端。** 不初始化 PyCore API 业务任务。全部读写通过智能合约 + 浏览器完成。

| 序号 | 功能 | 状态 |
|------|------|------|
| — | Not applicable (frontend-only MVP) | 跳过 |

若 V2 引入 IPFS 索引或 LLM 网关，再单独立项。

---

## 五、功能详情（开发时展开）

各功能的组件拆分、service 调用链、验收步骤在 `.sdd/tasks.json` 生成时由 Planner 展开。

**8 步 Demo 验收路径（用户可见）：**

1. Connect Wallet on Landing  
2. Register pet on Pet & Access → Passport card populated  
3. Switch Demo Persona to AI Service → submit alert proof  
4. Switch to Owner → grant Vet access  
5. Switch to Vet → submit medical proof  
6. Switch to Owner → grant Insurer access  
7. Switch to Insurer → verify proof → MATCH  
8. Switch to Admin → distribute reward → history updated  

---

## 六、开发顺序建议

### 阶段 1：前端脚手架 + Shell（Mock）

1. Vite + React + TS + Ant Design 初始化  
2. 设计 tokens + AppShell + Demo Banner  
3. Landing + Home 页面  

### 阶段 2：核心业务页（Mock services）

4. HashService + Mock contract services  
5. Pet & Access（Passport card 优先）  
6. Health Proof  
7. Reward  
8. TxFeedback 全局组件  

**用户门禁：** UI/UX 与原型一致

### 阶段 3：Wallet Adapter + 真实 ABI 联调

9. 注入 PowerBlocks env + ABI JSON  
10. `VITE_USE_MOCK=false` 切换真实合约  
11. 按 Read-Data Rule 实现 getters → events → fallback  

**用户门禁：** 8 步 Demo 在测试网走通

### 阶段 4：E2E 回归

12. 全流程 + 异常分支（wrong network, revert, mismatch）  
13. Demo Mode 与 Live Mode 行为隔离验证  

---

## 七、原型与设计参考

| 资产 | 路径 |
|------|------|
| HTML 原型 | `docs/prototypes/` |
| 原型交接 | `docs/prototypes/README.md` |
| PRD 定稿 | `docs/PRD.md` |
| 接口契约 | `docs/api-contracts.md` |

---

*Plan version: Phase C initial · Frontend-only MVP*
