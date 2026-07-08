# Petally — Startup Guide

## Requirements

- Node.js 18+ and npm
- Modern browser (Chrome / Edge / Safari)

No backend required for V1 Mock MVP.

## Environment

Copy and adjust:

```bash
cp frontend/.env.example frontend/.env
```

Default:

```text
VITE_USE_MOCK=true
```

Optional (for live chain integration — T-009):

```text
VITE_USE_MOCK=false
VITE_CHAIN_ID=
VITE_RPC_URL=
VITE_EXPLORER_URL=
VITE_PET_REGISTRY_ADDRESS=
VITE_ACCESS_CONTROL_ADDRESS=
VITE_HEALTH_PROOF_ADDRESS=
VITE_REWARD_ADDRESS=
```

## Install & Run

```bash
cd frontend
npm install
npm run dev
```

| Mode | URL | Port |
|------|-----|------|
| Agent / auto test | http://localhost:5199 | 5199 |
| User acceptance | http://localhost:5175 | 5175 (run `npm run dev -- --port 5175`) |

## Build & Quality

```bash
npm run type-check
npm run lint
npm run build
npm run preview
```

## Demo Path (Mock)

1. Open `/` → **Connect Wallet**
2. **Home** → follow 8-step guide
3. **Pet & Access** → Register Pet, Grant Access
4. **Health Proof** → Submit proofs, Verify
5. **Reward** → Distribute (Admin persona)

Use **Demo Persona** dropdown to switch roles. All transactions are simulated when `VITE_USE_MOCK=true`.

## Static Prototype Reference

HTML prototypes: `docs/prototypes/index.html`

## Project Docs

- PRD: `docs/PRD.md`
- API contracts: `docs/api-contracts.md`
- Plan: `docs/Plan.md`
