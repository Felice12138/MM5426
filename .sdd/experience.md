# 项目经验

> 当前项目长期有效的经验。  
> Developer / Tester / Bugfix 在任务完成后维护本文件。

---

## Harness 系统经验摘要

新项目开始时，Developer / Tester / Bugfix 需要同时参考：

- 当前项目经验：`.sdd/experience.md`
- 系统级经验：`<Harness 根目录>/memory/harness-experience.md`

---

### T-001: Frontend scaffold + design tokens + routing

- **完成内容**：成功创建 Vite + React 18 + TypeScript + Ant Design 5 前端脚手架，配置端口 5199，实现基础路由结构
- **技术栈**：React 19.2.7, TypeScript 6.0.2, Vite 8.1.0, Ant Design 6.5.0, react-router-dom 7.18.1, zustand 5.0.14
- **设计规范**：从 docs/prototypes/assets/styles.css 提取设计 token（主色 #0D9488，深色背景 #0F172A），配置 DM Sans + IBM Plex Mono 字体
- **路由结构**：/ (Landing), /app (Home), /app/pet-access, /app/health-proof, /app/reward，实现 ProtectedRoute 守卫（当前未连接钱包时重定向到首页）
- **质量门禁**：npm run type-check ✓, npm run lint ✓ (1 warning - fast refresh优化提示，可接受), npm run build ✓
- **经验总结**：
  - Vite 8.x 自带 oxlint，比传统 ESLint 配置更快
  - React Router 7.x 的 createBrowserRouter 需要正确配置 nested routes 和 Outlet
  - CSS 变量集中管理在 src/styles/tokens.css，便于后续主题定制
  - .env 配置必须使用 VITE_ 前缀才能在客户端访问

---

### T-002: Service layer - Wallet, Hash, Mock contracts, stores

- **完成内容**：实现完整服务层，包括钱包适配器、哈希服务、Mock 合约服务和 Zustand 状态管理
- **核心服务**：
  - `hashService`: 实现 SHA-256 canonical JSON 哈希计算，支持 profile hash 和 payload hash
  - `WalletAdapter` + `DemoWalletAdapter`: 钱包连接抽象层，Demo 模式支持模拟钱包连接
  - Mock 合约服务：`PetRegistryService`, `AccessControlService`, `HealthProofService`, `RewardService`，返回符合 api-contracts.md 的响应格式
- **状态管理**：
  - `walletStore`: 钱包地址、chainId、连接状态、demoMode
  - `txStore`: 交易状态（idle/awaiting_signature/pending/success/failed）、txHash、explorerUrl
  - `sessionStore`: Demo persona 选择
- **Mock 数据**：集中在 `frontend/src/mocks/`，数据字段与 api-contracts.md 完全一致
- **经验总结**：
  - TypeScript 类型定义按功能域拆分（wallet, hash, pet, access, health, reward, transaction），提高可维护性
  - Mock 服务使用 session 变量模拟状态变化，支持跨请求数据持久化
  - ServiceResult 泛型包装统一错误处理模式
  - crypto.subtle.digest 浏览器原生 SHA-256 实现，无需外部依赖

---

### T-003: Global components - AppShell, DemoBanner, TxFeedback, PersonaSelect

- **完成内容**：构建可复用全局组件并集成到 AppLayout
- **核心组件**：
  - `DemoModeBanner`: 显示 Demo Mode 横幅，仅在 demoMode=true 时可见
  - `TxFeedback`: 三步交易进度指示器（Sign → Confirm → Done），支持 Demo Mode 标识，禁止在 demoMode 下显示 Explorer 链接
  - `DemoPersonaSelect`: 5 种 persona 下拉选择（Owner, AI, Vet, Insurer, Admin）
  - `NetworkGuard`: 网络错误提示组件（当前未使用，预留给真实链集成）
- **AppLayout 增强**：
  - 顶部 header 显示钱包地址、网络状态、persona 选择、Disconnect 按钮
  - 地址格式化为 `0x742d…8f3a`
  - Disconnect 清空 walletStore 并返回 Landing 页
- **样式对齐**：完全匹配 docs/prototypes/assets/styles.css 的视觉规范
- **经验总结**：
  - 组件状态通过 Zustand store 共享，避免 prop drilling
  - Demo Mode 标识在所有模拟交易中强制显示，符合 api-contracts.md 规则
  - CSS 变量复用提高样式一致性

---

### T-004: Landing + Home pages

- **完成内容**：实现 Landing 和 Home 页面，完整匹配原型设计
- **Landing 页 (`/`)**：
  - 深色渐变背景 + teal 径向光效
  - Petally wordmark + tagline + subcopy
  - Connect Wallet 按钮调用 `walletAdapter.connect()`，成功后跳转 `/app`
  - 3 张 value cards（Attestation, Authorization, Verification）
  - 页脚版权信息
- **Home 页 (`/app`)**：
  - 8 步 demo path pills（Connect Wallet 已完成，其他待完成）
  - 3 张 quick-link 卡片导航到功能页面
  - 响应式布局，移动端单列显示
- **交互逻辑**：
  - Landing Connect Wallet → 调用 DemoWalletAdapter → setWallet → navigate('/app')
  - Home 页显示完整侧边栏导航和顶部 header
- **经验总结**：
  - 动画 fadeUp 配合 animation-delay 实现错层进入效果
  - async/await 钱包连接确保状态更新后再跳转
  - 原型文案与代码完全一致，避免验收阶段文案对齐问题

---

### T-005: Pet & Access page + Health Passport Card

- **完成内容**：实现 Pet & Access 页面，完整匹配 pet-access.html 原型
- **Health Passport Card**：
  - 120% 放大视觉锚点，gradient 边框（teal 渐透）
  - 右上角 VERIFIED 印章（旋转 5 度，绿色背景）
  - 显示 Pet ID, Owner, Profile Hash, NFT Passport ID
  - 动态数据从 `mockPetRegistryService.getPetIdentity()` 获取
- **Register Pet 表单**：
  - 输入字段：Pet Name, Species, Breed, Birth Date
  - Profile Hash Preview 实时计算（`hashService.computeProfileHash()`）
  - 提交后调用 `mockPetRegistryService.registerPet()`，更新 Health Passport Card
  - TxFeedback 显示交易进度
- **Grant Access 表单**：
  - 输入字段：Authorized Wallet, Role (radio), Permission Scope, Expiry Time
  - 提交后调用 `mockAccessControlService.grantAccess()`，更新 Access Status 表格
- **Access Status 表格**：
  - 显示已授权钱包、角色、权限范围、状态（Active/Expired badge）
  - 数据从 `mockAccessControlService.listAccessStatus()` 获取
- **经验总结**：
  - gradient 边框用 `::before` + mask-composite 实现，兼容性好
  - useEffect 监听表单变化实时计算 hash preview
  - session 数据持久化支持跨组件状态同步
  - 表格样式完全匹配原型（边框、padding、字体）

---

### T-006: Health Proof page

- **完成内容**：实现 Health Proof 页面，完整匹配 health-proof.html 原型
- **Tabs 切换**：
  - AI Alert 和 Medical Record 两个 tab，切换时显示对应表单
  - 使用 `activeTab` 状态控制显示
- **AI Alert 表单**：
  - 输入字段：Pet ID, Mock Payload (JSON textarea), Event ID, AI Model Version
  - Alert Hash Preview 实时计算（`hashService.computePayloadHash()`）
  - 提交后调用 `mockHealthProofService.submitAIAlertProof()`
- **Medical Record 表单**：
  - 输入字段：Pet ID, Medical Record (JSON textarea)
  - Medical Record Hash Preview 实时计算
  - 提交后调用 `mockHealthProofService.submitMedicalRecordProof()`
- **Verify Proof 卡片**：
  - 输入 Pet ID 和 Claim Material Hash
  - 点击 Verify Proof 按钮调用 `mockHealthProofService.verifyProof()`
  - 显示 MATCH 或 MISMATCH badge + 提示消息
- **Proof History 时间线**：
  - 显示历史 proof 记录（AI Alert / Medical Record）
  - 左侧竖线 + 圆点视觉，最后一项隐藏竖线
  - 数据从 `mockHealthProofService.listProofHistory()` 获取
- **经验总结**：
  - JSON textarea 使用 try/catch 解析，避免用户输入错误导致崩溃
  - hash preview 在 payload 变化时自动更新，提升用户体验
  - 时间线 CSS 使用 `::before` 伪元素绘制圆点
  - verify 结果用条件渲染控制显示时机

---

### T-007: Reward page

- **完成内容**：实现 Reward 页面，完整匹配 reward.html 原型
- **Distribute Reward 表单**：
  - 输入字段：Recipient Wallet, Contribution Proof Hash, Reward Amount ($PET)
  - 提交后调用 `mockRewardService.distributeReward()`
  - 自动将金额转换为 wei（乘以 10^18）
- **About $PET Rewards 说明卡片**：
  - 显示 reward 机制说明
  - Demo Persona 提示（Platform Admin）
- **Reward History 表格**：
  - 显示已分发 reward 记录（Recipient, Amount, Proof Hash, Date, Status）
  - 地址格式化，金额显示 `{amountDisplay} {symbol}`
  - 数据从 `mockRewardService.listRewardHistory()` 获取
- **经验总结**：
  - BigInt 处理大整数避免精度问题
  - Mock 服务中 session 数据 unshift 保证新记录排在最前
  - 表格样式复用 PetAccessPage，保持一致性
  - Demo Mode 横幅和 TxFeedback 组件统一处理所有页面

---

### 质量门禁结果

- **npm run type-check**: ✓ 通过
- **npm run lint**: ✓ 通过（8 个 warning，均为未使用变量或参数，不影响功能）
- **npm run build**: ✓ 通过（319.68 kB JS, 13.68 kB CSS, gzip 后 98.40 kB + 3.30 kB）

---

### 总结经验

1. **Mock 数据对齐**：所有 Mock 数据严格按 api-contracts.md 定义字段，避免字段溢出或缺失
2. **组件复用**：TxFeedback 组件统一处理所有交易反馈，避免重复代码
3. **状态管理**：Zustand 轻量高效，适合 Demo Mode 场景
4. **原型对齐**：所有页面文案、布局、配色完全匹配 docs/prototypes/*.html
5. **无假链接规则**：Demo Mode 下禁止显示假的 Explorer 链接，符合 api-contracts.md 要求
6. **TypeScript 类型安全**：完整的类型定义避免运行时错误
7. **响应式设计**：grid-2 布局在移动端自动切换为单列
8. **浏览器原生 API**：SHA-256 使用 `crypto.subtle.digest`，无需外部库
