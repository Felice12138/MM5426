# Petally — Product Requirements Document (Final)

> **Brand:** Petally  
> **Tagline:** A Trusted Health Passport for Every Pet  
> **UI Language:** English  
> **Dev Docs Language:** 中文  
> **Project Type:** Web (React + TypeScript + Vite + Ant Design)  
> **Architecture:** Hybrid on-chain / off-chain · Wallet-only auth · **No backend in V1**  
> **Visual Direction:** C — Digital Passport Center · **Demo-quality UI (polished & eye-catching)**  
> **Document status:** Phase C final · Aligned with confirmed HTML prototypes

---

## 1. Background & Research Summary

### 1.1 Problem Statement

Pet health data is fragmented across devices, clinics, and platforms. Owners cannot easily manage records or prove they have not been tampered with. Vets and insurers lack transparent authorization scope and verifiable record provenance.

**Petally** provides data attestation, integrity verification, access authorization, and operation audit trails — without putting full medical content on-chain.

### 1.2 Solution Architecture

| Layer | Responsibility |
|-------|----------------|
| **Off-chain** | Full pet profiles, medical records, AI analysis results (sensitive / large) |
| **On-chain** | Hashes, timestamps, ownership, access permissions, verification results, reward records |
| **Smart contracts** | Enforce register, grant access, submit proof, verify proof, distribute reward |

### 1.3 Locked On-Chain Architecture

```text
PetRegistry
├── register pet
└── read pet identity

HealthProof
├── submit AI alert proof
├── submit medical record proof
├── verify proof
└── read proof history

AccessControl
├── grant access
└── read access status

Reward
├── distribute reward
└── read reward history
```

### 1.4 Visual & Brand Decisions (Phase R)

- **Direction C:** Digital Passport Center — dark Hero, large Health Passport card, verification stamps
- **Reference:** PetsInfo credential card, PetChain verification narrative, Petso trust copy
- **Demo quality:** Landing and Passport card must be visually polished (gradients, motion, strong hierarchy)
- **5-page structure:** Landing (marketing) + App shell (Home + 3 feature pages)

---

## 2. Page Inventory & Navigation (A1)

### 2.1 Page List

| # | Page Name | Route (proposed) | Type | Contract Ops | Visible Roles | Entry | Navigation To |
|---|-----------|------------------|------|--------------|---------------|-------|---------------|
| P00 | Landing | `/` | Marketing Hero | ❌ None | All | Direct URL | P01 (after Connect) |
| P01 | Home | `/app` | App Hub | ❌ None | Connected wallets | Landing CTA, Side nav | P02, P03, P04 |
| P02 | Pet & Access | `/app/pet-access` | Passport + Forms | ✅ PetRegistry, AccessControl | Owner (write), others read | Side nav, Quick links | P03 |
| P03 | Health Proof | `/app/health-proof` | Proof Hub | ✅ HealthProof | AI, Vet, Insurer, Owner | Side nav | — |
| P04 | Reward | `/app/reward` | Reward Hub | ✅ Reward | Admin (write), Owner (read) | Side nav | — |

**Page roles in V1:**

- **5 MVP pages total:** Landing, Home, Pet & Access, Health Proof, Reward
- **3 core business pages** carry all contract read/write: P02, P03, P04
- **2 shell pages:** Landing (marketing + Connect Wallet), Home (wallet status, network guard, demo guide, navigation)

### 2.2 Navigation Flow

```text
P00 Landing ──Connect Wallet──▶ P01 Home
                                    │
                    ┌───────────────┼───────────────┐
                    ▼               ▼               ▼
                 P02 Pet        P03 Health      P04 Reward
                 & Access        Proof
```

### 2.3 Global Layout (P01–P04)

- **Header:** Petally mini brand · Wallet address · Network badge · Disconnect
- **Side nav:** Home / Pet & Access / Health Proof / Reward
- **Global component:** Unified Tx Feedback (all write operations)

### 2.4 Auth Model

| Concept | Implementation |
|---------|----------------|
| User login | Connect Wallet (no email/password) |
| User register | ❌ Not in scope |
| Pet register | `PetRegistry.registerPet()` on P02 |
| Role switching | **Demo Persona** switcher (3–5 test wallets) or manual wallet change — UI label only, **not on-chain identity auth** |

---

## 3. Feature Definition by Page (A2)

### 3.1 P00 Landing

| ID | Feature | Done When |
|----|---------|-----------|
| F-00-01 | Brand Hero | Petally + tagline + visual hero visible on load |
| F-00-02 | Value Highlights | 3 English value-prop cards visible |
| F-00-03 | Connect Wallet CTA | Wallet connects; redirects to P01 |
| F-00-04 | Visual Polish | Demo-quality dark hero, gradients, responsive |

**Out of scope:** App shell, contract forms, side nav, account signup.

### 3.2 P01 Home

| ID | Feature | Done When |
|----|---------|-----------|
| F-01-01 | Wallet Status Bar | Address + connect/disconnect visible |
| F-01-02 | Network Guard | Wrong network shows warning |
| F-01-03 | Demo Path Guide | 8-step English demo path visible |
| F-01-04 | Quick Navigation | Cards link to P02 / P03 / P04 |
| F-01-05 | App Shell Nav | Side nav with active state |

**Out of scope:** Balances, token prices, notification center.

### 3.3 P02 Pet & Access

| ID | Feature | Contract | Done When |
|----|---------|----------|-----------|
| F-02-01 | Health Passport Card | — | Large card shows Pet ID, Owner, Profile Hash, NFT Passport ID, badge |
| F-02-02 | Register Pet | PetRegistry | Form → tx success → card populated |
| F-02-03 | Read Pet Identity | PetRegistry | Query by Pet ID → card updated |
| F-02-04 | Grant Access | AccessControl | grantAccess() success with scope + expiry |
| F-02-05 | Read Access Status | AccessControl | List shows wallet, scope, expiry, status |

**Out of scope:** revokeAccess, renewAccess (V2+). `checkAccess` or other permission reads **included in V1 if required by final ABI** for grant/verify flows. No IPFS upload, no file storage in V1.

### 3.4 P03 Health Proof

| ID | Feature | Contract | Done When |
|----|---------|----------|-----------|
| F-03-01 | Submit AI Alert Proof | HealthProof | AI wallet submits alert hash + metadata |
| F-03-02 | Submit Medical Record Proof | HealthProof | Vet wallet submits medical hash |
| F-03-03 | Verify Proof | HealthProof | Match / Mismatch result with stamp badge |
| F-03-04 | Read Proof History | HealthProof | Timeline/table per Pet ID |
| F-03-05 | Off-chain Mock Input | — | Form data → frontend SHA256 hash |

**Out of scope:** Real LLM, EMR, full insurance workflow, PDF export.

### 3.5 P04 Reward

| ID | Feature | Contract | Done When |
|----|---------|----------|-----------|
| F-04-01 | Distribute Reward | Reward | Admin distributes $PET with proof hash |
| F-04-02 | Read Reward History | Reward | Table with recipient, amount, tx link |
| F-04-03 | Reward Tx Feedback | — | Uses global Tx component |

### 3.6 Global: Tx Feedback (F-G-01)

All write operations show: **Function name → Awaiting Signature → Pending → Success / Failed → Tx Hash → Explorer link → Revert message**.

---

## 4. Mission, Personas & Version Plan (A3)

### 4.1 Mission

Enable trustworthy, verifiable pet health data collaboration between owners, vets, insurers, and AI services — with minimal on-chain footprint and maximum transparency.

### 4.2 Personas

| Persona | Goal |
|---------|------|
| **Pet Owner** | Register pet identity, grant access, view proofs & rewards |
| **AI Health Service** | Submit alert proofs from off-chain analysis |
| **Veterinarian** | Submit medical record proofs after authorization |
| **Insurer** | Verify claim materials against on-chain proofs |
| **Platform Admin** | Distribute $PET rewards for data contributions |

### 4.3 V1 / MVP

**Summary:** 5-page MVP covering four contracts and one complete Demo user path.

Implement **5 pages**, of which **only 3 core business pages** carry contract operations:

1. **Landing** — marketing + Connect Wallet (no contract ops)
2. **Home** — wallet status, network guard, demo guide, navigation (no contract ops)
3. **Pet & Access** — PetRegistry + AccessControl
4. **Health Proof** — HealthProof
5. **Reward** — Reward

**V1 goals:**

- Cover all four contracts: PetRegistry, AccessControl, HealthProof, Reward
- Run one complete **8-step Demo path**
- Unified Wallet / Network state (Wallet Adapter pattern)
- Unified Transaction Feedback component
- Demo-grade Off-chain Mock Data
- High-fidelity **English UI** (demo-quality, polished & eye-catching)
- **Do not** expand into a full commercial platform

| Scope | Included in V1 |
|-------|----------------|
| Pages | 5 MVP pages (2 shell + 3 contract pages) |
| Contracts | All 4 locked architecture contracts |
| Demo path | Full 8-step flow |
| Wallet | Wallet Adapter + Network Guard (MetaMask tentative, not hard-coded) |
| Hash | Replaceable Hash Service (temporary SHA-256 mock) |
| Read APIs | ABI getters → events → session/Mock with Demo Mode label |
| AI | Browser Mock only |
| Backend | None |

**MVP demo path (8 steps):**

1. Owner connects wallet  
2. Owner registers pet  
3. AI Service submits alert proof  
4. Owner grants Vet access  
5. Vet submits medical proof  
6. Owner grants Insurer access  
7. Insurer verifies proof  
8. Platform distributes $PET reward  

### 4.4 V2+

| Feature | Notes |
|---------|-------|
| Real LLM / AI analysis | Requires API keys & possibly backend |
| IPFS or other production off-chain storage | Infrastructure scope |
| revokeAccess / renewAccess | Not in V1 locked architecture |
| PDF export | Reporting enhancement |
| Multi-pet dashboard | Beyond single-pet demo |
| Advanced search, filters and analytics | Platform scale features |

**V1 retention rule:** If `checkAccess` or other permission **read** capabilities are **necessary** for V1 contract calls (e.g. Vet submit gated by access check), they **stay in V1** — not automatically deferred to V2.

---

## 5. Key Implementation Notes (A4)

### 5.1 Wallet

```text
Landing Connect Wallet
→ App Wallet Status
→ PowerBlocks Network Guard
```

- Use a **Wallet Adapter** abstraction — **do not** bind pages or business logic directly to MetaMask APIs.
- MetaMask is a **tentative** default provider, not final confirmation.
- Supports **Demo Mode** when no wallet is available (clearly labelled).

### 5.2 Contract

```text
Final ABI-driven read/write
→ shared contract service layer
→ unified transaction state machine
```

- All functions, parameters, return values, events, and permissions **must match the final ABI**.
- **Do not invent** getters, history enumeration, or access functions.
- Mock contract services allowed when ABI/addresses missing — must be clearly labelled **Demo Mode**.

### 5.3 Hash Mock

```text
Form JSON
→ deterministic serialization
→ replaceable hash service
→ proof submission / verification
```

- V1 may use **SHA-256** temporarily, but Hash logic **must be encapsulated** in an independent, replaceable `HashService`.
- **V1 Mock Hash Specification** (concrete, replaceable when contract confirms):

| Item | V1 Value |
|------|----------|
| Algorithm | SHA-256 |
| Output format | `0x` + 64 hex chars (bytes32-compatible) |
| Serialization | `JSON.stringify` of canonical object, keys sorted alphabetically, no whitespace |
| Encoding | UTF-8 |
| Profile fields | `name`, `species`, `breed`, `birthDate` (omit empty optional keys) |
| Alert/Medical fields | Full mock JSON payload as submitted in form |

- When final contract specifies keccak256 or different field order, swap `HashService` implementation only; UI and service interfaces unchanged.

**AI alert MVP:** Sample or editable JSON payload; `AI Model Version` default `v1.0-demo`.

### 5.4 Demo Wallets & Demo Persona

- Support **3–5 test wallets** (not a fixed requirement of 5).
- Roles: Owner, AI Service, Vet, Insurer, Admin.
- Final wallet count and role permissions determined by **contract access-control design**.
- If using a frontend **Demo Persona switcher**, label it explicitly as **Demo Persona** — not on-chain identity authentication.
- On-chain enforcement only where the contract requires it.

### 5.5 Read-Data Rule

The following features depend on **actual ABI support**:

- Read Pet Identity
- Read Access Status
- Read Proof History
- Read Reward History

**Implementation priority:**

1. Use confirmed contract **getter** functions
2. Otherwise derive data from confirmed **emitted events**
3. Otherwise use **current-session or Mock data** with a visible **Demo Mode** label

**Do not silently invent contract functions.**

### 5.6 Mock Transaction Rule

Mock transactions must be clearly labelled **Demo Mode**.

**Do not:**

- Present mock hashes as real blockchain transactions
- Generate fake Explorer proof
- Claim that mock data has been written on-chain

When real integration is unavailable, Tx Feedback shows Demo Mode state instead of falsified Success + Explorer links.

---

## 6. Data Contract Checklist (A5)

### 6.1 Business Data Entities

#### Pet Profile (off-chain form → Profile Hash)

- [ ] `name` (string, required)
- [ ] `species` (enum: Dog / Cat / Other)
- [ ] `breed` (string, optional)
- [ ] `birthDate` (date string ISO8601, optional)
- [ ] `profileHash` (bytes32, SHA-256 of canonical JSON)

#### Pet Identity (on-chain read)

- [ ] `petId` (uint256 or bytes32 — per ABI)
- [ ] `ownerWallet` (address)
- [ ] `profileHash` (bytes32)
- [ ] `nftPassportId` (uint256 or string — per ABI)
- [ ] `registeredAt` (timestamp — per ABI event/state)

#### Access Grant

- [ ] `petId`
- [ ] `authorizedWallet` (address)
- [ ] `role` (enum: Vet | Insurer)
- [ ] `permissionScope` (string or enum — **must match ABI**)
- [ ] `expiryTime` (uint256 unix timestamp)
- [ ] `status` (enum: Active | Expired — derived from expiry + chain state)

#### Health Proof — AI Alert

- [ ] `petId`
- [ ] `eventId` (string UUID, frontend-generated)
- [ ] `alertHash` (bytes32)
- [ ] `timestamp` (uint256)
- [ ] `aiModelVersion` (string)

#### Health Proof — Medical Record

- [ ] `petId`
- [ ] `eventId` (string UUID)
- [ ] `medicalRecordHash` (bytes32)
- [ ] `timestamp` (uint256)
- [ ] `submitterWallet` (address, Vet)

#### Proof Verification Result

- [ ] `petId`
- [ ] `submittedHash` (bytes32)
- [ ] `onChainHash` (bytes32)
- [ ] `result` (enum: Match | Mismatch | Unknown)
- [ ] `verifiedAt` (timestamp)

#### Reward Record

- [ ] `recipientWallet` (address)
- [ ] `contributionProofHash` (bytes32)
- [ ] `amount` (uint256, $PET decimals per ABI)
- [ ] `distributedAt` (timestamp)
- [ ] `txHash` (string)

#### Transaction UI State (frontend)

- [ ] `idle` → `awaiting_signature` → `pending` → `success` | `failed`
- [ ] `contractName`, `functionName`, `txHash`, `errorMessage`

### 6.2 Interface & Integration Contract

**MVP has no REST backend.** Frontend integrates via:

#### Wallet Provider

- [ ] `eth_requestAccounts` / wagmi `connect`
- [ ] `eth_chainId` for network guard
- [ ] `wallet_switchEthereumChain` (user-initiated only, optional)

#### Smart Contract Reads

- [ ] Return values parsed per ABI; display errors as user-readable English messages

#### Smart Contract Writes

- [ ] Revert reasons surfaced in Tx Feedback component
- [ ] Explorer URL pattern: `{EXPLORER_BASE}/tx/{txHash}`

#### Frontend Error Normalization (internal)

```typescript
// Unified UI error shape (frontend only, no REST)
interface UiError {
  code: 'WALLET_REJECTED' | 'WRONG_NETWORK' | 'CONTRACT_REVERT' | 'RPC_ERROR' | 'VALIDATION';
  message: string; // English, user-facing
}
```

### 6.3 AI Feature Section

| Item | MVP Decision |
|------|--------------|
| AI involvement | Off-chain mock only; on-chain stores alert hash |
| Model / API | **Mock** — no real LLM in V1 |
| Default model version | `v1.0-demo` |
| Auto-execute | ❌ Requires wallet submit |
| User confirm | Show hash preview before submit |

---

## 7. External Dependencies & Config Draft (A5-3)

> **Confirmed:** V1 AI Mock and no traditional backend.  
> **Deployment inputs (provided before real chain integration):** PowerBlocks config, final ABI JSON, deployed addresses, role permissions. Until then: Mock/降级开发.

| Dependency | Purpose | Required Configuration | Fallback When Missing | Status |
|------------|---------|------------------------|------------------------|--------|
| **PowerBlocks** | Blockchain read/write | Chain ID, RPC URL, Explorer URL, chain name, native currency | UI + Mock Adapter; disable real integration | **降级 Mock 开发** |
| **Four contract ABIs and addresses** | All contract operations | ABI JSON, deployed address, deployment chain | Labelled Mock Services; no invented real calls | **降级 Mock 开发** |
| **Contract roles and access rules** | Who may call each function | Owner, AI, Vet, Insurer, Admin permissions | Demo Persona switch only | **降级 Mock 开发** |
| **Browser wallet** | Transaction signing | Tentatively MetaMask via Wallet Adapter | Wallet Adapter + Demo Mode | **Adapter + Demo Mode** |
| **Hash specification** | Proof hashes | V1 SHA-256 mock rules (see §5.3); swap when ABI confirms | SHA-256 Mock Service | **Mock Service 已定义** |
| **LLM / AI** | Health analysis | None in V1 | Browser mock analysis | **Mock** |
| **Backend / DB / Login / IPFS / Payment / SMS** | Not in V1 | None | None | **Not included** |

### Demo Wallet Addresses (3–5)

| Role | Address | Status |
|------|---------|--------|
| Pet Owner | Configured at integration time | **Demo Persona 占位** |
| AI Service | Configured at integration time | **Demo Persona 占位** |
| Veterinarian | Configured at integration time | **Demo Persona 占位** |
| Insurer | Configured at integration time | **Demo Persona 占位** |
| Platform Admin | Configured at integration time | **Demo Persona 占位** |

---

## 8. English UI Copy Reference (selected)

| Location | Copy |
|----------|------|
| Landing H1 | Petally |
| Landing subtitle | A Trusted Health Passport for Every Pet |
| CTA | Connect Wallet |
| Nav | Home · Pet & Access · Health Proof · Reward |
| Demo Mode | Demo Mode · Simulated · Not on-chain |
| Demo Persona | Demo Persona · Switch Role |
| Passport card | Health Passport · Verified · Pet ID · Owner · Profile Hash |
| Tx states | Awaiting Signature · Pending · Success · Failed |
| Verify | Match · Mismatch |

---

## 9. Out of Scope (Explicit)

- Email/password login or signup pages
- Backend server, database, notification center
- Full insurance claims workflow
- On-chain AI execution
- Contract functions not present in ABI
- Fabricated Explorer links or on-chain claims in Demo Mode
- Non-English UI strings

---

## 10. Roadmap Final (Phase C)

### V1 / MVP — 5 pages, 4 contracts, 1 demo path

| Milestone | Deliverable | Priority |
|-----------|-------------|----------|
| M1 | Landing + App Shell + Wallet Adapter + Demo Mode | MVP |
| M2 | Pet & Access (PetRegistry + AccessControl) | MVP |
| M3 | Health Proof (HealthProof + HashService) | MVP |
| M4 | Reward (Reward contract) | MVP |
| M5 | Real PowerBlocks integration (when config + ABI provided) | MVP completion gate |

### V2+

Real LLM, IPFS storage, revokeAccess/renewAccess, PDF export, multi-pet dashboard, advanced search/filters/analytics.

---

## 11. Technical Architecture Blueprint

### 11.1 Stack

| Layer | Choice | Rationale |
|-------|--------|-----------|
| UI | React 18 + TypeScript | SDD default Web stack |
| Build | Vite | Fast dev, env for chain config |
| Routing | react-router-dom v6 | 5 pages + auth guard |
| Components | Ant Design 5 | Desktop Web default; themed via CSS variables |
| Web3 | wagmi v2 + viem | Wallet Adapter backing; ABI-driven calls |
| State | Zustand | Wallet, network, demo mode, tx state, session reads |
| Hash | Web Crypto SHA-256 | Replaceable HashService |
| Backend | **None (V1)** | All logic on-chain + browser |

### 11.2 Frontend Layering

```text
pages/           → route-level composition (English UI)
components/      → PassportCard, TxFeedback, DemoBanner, AppShell
services/
  wallet/        → WalletAdapter interface + MetaMaskAdapter + DemoAdapter
  contracts/     → PetRegistryService, AccessControlService, HealthProofService, RewardService
  hash/          → HashService (SHA-256 mock, swappable)
  mock/          → MockContractServices when VITE_USE_MOCK=true
stores/          → walletStore, txStore, sessionStore
config/          → chains, contract addresses, ABIs
```

### 11.3 Deployment

| Target | Method |
|--------|--------|
| Static frontend | Vite build → static host (Vercel / Netlify / course server) |
| Env vars | `VITE_CHAIN_ID`, `VITE_RPC_URL`, `VITE_EXPLORER_URL`, `VITE_*_ADDRESS`, `VITE_USE_MOCK` |
| Contracts | Pre-deployed on PowerBlocks; addresses in env |

No server-side deployment in V1.

---

## 12. Prototype Mapping

| PRD Page | Route | Prototype File | Production Page |
|----------|-------|----------------|-----------------|
| P00 Landing | `/` | `docs/prototypes/index.html` | `pages/Landing.tsx` |
| P01 Home | `/app` | `docs/prototypes/home.html` | `pages/Home.tsx` |
| P02 Pet & Access | `/app/pet-access` | `docs/prototypes/pet-access.html` | `pages/PetAccess.tsx` |
| P03 Health Proof | `/app/health-proof` | `docs/prototypes/health-proof.html` | `pages/HealthProof.tsx` |
| P04 Reward | `/app/reward` | `docs/prototypes/reward.html` | `pages/Reward.tsx` |

Shared assets: `docs/prototypes/assets/styles.css` → Ant Design theme tokens + CSS modules.

---

## 13. Core Flow Diagrams

### 13.1 8-Step Demo Path

```mermaid
flowchart LR
  A[Connect Wallet] --> B[Register Pet]
  B --> C[AI Alert Proof]
  C --> D[Grant Vet]
  D --> E[Medical Proof]
  E --> F[Grant Insurer]
  F --> G[Verify Proof]
  G --> H[Distribute Reward]
```

### 13.2 Register Pet Sequence

```mermaid
sequenceDiagram
  participant O as Pet Owner
  participant UI as Pet & Access Page
  participant H as HashService
  participant W as WalletAdapter
  participant C as PetRegistry Contract

  O->>UI: Fill pet form
  UI->>H: computeProfileHash(form)
  H-->>UI: profileHash
  O->>UI: Click Register Pet
  UI->>W: requestSignature(registerPet)
  alt Demo Mode
    W-->>UI: simulated success
    UI-->>O: Demo Mode tx feedback
  else Live Mode
    W->>C: registerPet(...)
    C-->>W: tx receipt
    W-->>UI: txHash
    UI->>C: read pet identity
    C-->>UI: petId, nftPassportId
    UI-->>O: Passport card updated
  end
```

### 13.3 Verify Proof (Exception: Mismatch)

```mermaid
sequenceDiagram
  participant I as Insurer
  participant UI as Health Proof Page
  participant H as HashService
  participant C as HealthProof Contract

  I->>UI: Submit claim material
  UI->>H: computeHash(material)
  H-->>UI: submittedHash
  UI->>C: verifyProof(petId, submittedHash)
  alt Match
    C-->>UI: valid
    UI-->>I: MATCH stamp
  else Mismatch
    C-->>UI: invalid
    UI-->>I: MISMATCH stamp + error detail
  end
```

---

## 14. Component Interaction

### 14.1 Module Map

| Module | Type | Depends On |
|--------|------|------------|
| `AppShell` | Layout | walletStore, routes |
| `DemoModeBanner` | UI | walletStore.demoMode |
| `DemoPersonaSelect` | UI | sessionStore (UI only) |
| `HealthPassportCard` | UI | pet identity DTO |
| `TxFeedback` | UI | txStore |
| `WalletAdapter` | Service | wagmi / DemoAdapter |
| `ContractServiceLayer` | Service | viem, ABIs, Mock fallback |
| `HashService` | Service | Web Crypto |

### 14.2 Call Relations

```text
Pages → Components → Stores → Services → (Mock | Chain)
Landing → WalletAdapter.connect → /app
PetAccess → PetRegistryService.registerPet → TxFeedback
PetAccess → AccessControlService.grantAccess → TxFeedback
HealthProof → HashService → HealthProofService.submit*
HealthProof → HealthProofService.verifyProof
Reward → RewardService.distributeReward → TxFeedback
```

---

## 15. Technology Choices & Risks

| Risk | Impact | Mitigation |
|------|--------|------------|
| Final ABI differs from assumed shapes | Read/write breaks | Contract service layer; ABI is single source; no invented methods |
| PowerBlocks config delayed | No live demo | `VITE_USE_MOCK=true`; Demo Mode banner |
| Hash algorithm mismatch vs contract | Verify fails | Swappable HashService; integrate when ABI confirms |
| Wallet provider varies | Connect failures | Wallet Adapter abstraction; Demo Adapter fallback |
| Demo Persona confused with on-chain roles | Wrong UX expectations | Explicit English labels; no fake enforcement claims |

---

*Document status: Phase C final · Product design complete*
