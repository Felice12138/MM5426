# Petally — HTML Prototype Handoff

> **Not production code.** Design validation only. Production frontend will be React + Vite + Ant Design.

**已走快速路径：** Design Spec 明确，直接生成高保真原型。

## How to View

Open in browser (no build required):

```text
docs/prototypes/index.html
```

**Flow:** Landing → Connect Wallet → Home → navigate via sidebar or quick links.

## Page Inventory

| File | Page | Contract Ops |
|------|------|--------------|
| `index.html` | Landing | None |
| `home.html` | Home / App Hub | None |
| `pet-access.html` | Pet & Access | PetRegistry, AccessControl |
| `health-proof.html` | Health Proof | HealthProof |
| `reward.html` | Reward | Reward |

## Key Components (must carry to production)

| Component | Location | Production notes |
|-----------|----------|------------------|
| Brand Hero | Landing | DM Sans wordmark, navy gradient mesh, fade-up motion |
| Demo Mode Banner | All app pages | Purple strip; never fake Explorer in demo |
| Demo Persona Select | App header | UI-only; not on-chain auth |
| Health Passport Card | Pet & Access | **120% visual anchor** — VERIFIED stamp, gradient border |
| Grant Access Form | Pet & Access | Vet/Insurer role, scope, expiry |
| Proof Tabs | Health Proof | AI Alert / Medical Record |
| Verify Stamp | Health Proof | MATCH / MISMATCH badge |
| Proof Timeline | Health Proof | Event ID, hash, timestamp |
| Reward Table | Reward | 3+ sample rows |
| Tx Feedback | P02–P04 | Awaiting → Pending → Success/Failed; Demo Mode label |

## Interaction States

| Interaction | Prototype behavior | Production |
|-------------|---------------------|------------|
| Connect Wallet | sessionStorage + redirect to home | Wallet Adapter |
| Disconnect | clear session → Landing | Adapter disconnect |
| Simulate Tx | 3-step animation, Demo Mode message | Real `waitForTransactionReceipt` |
| Verify Proof | Show MATCH stamp | `HealthProof.verifyProof()` |
| Tab switch | AI Alert / Medical Record | Same |

## Mock Data Structures

```json
{
  "pet": {
    "petId": "PET-00042",
    "name": "Max",
    "species": "Dog",
    "breed": "Golden Retriever",
    "profileHash": "0xa3f8…91c2",
    "nftPassportId": "HP-8842"
  },
  "accessGrant": {
    "authorizedWallet": "0x8ba1…4e2f",
    "role": "Veterinarian",
    "permissionScope": "Read Health Records",
    "expiryTime": "2026-12-31",
    "status": "Active"
  },
  "proof": {
    "eventId": "evt-a1b2-c3d4",
    "alertHash": "0x7e4b…2f91",
    "aiModelVersion": "v1.0-demo"
  }
}
```

## Real API / Contract Integration Points

| Feature | Prototype | Production |
|---------|-----------|------------|
| Wallet connect | Mock address | Wallet Adapter (MetaMask tentative) |
| registerPet | Simulated tx | PetRegistry ABI |
| grantAccess | Simulated tx | AccessControl ABI |
| submit proofs | Simulated tx | HealthProof ABI |
| verify proof | UI stamp only | HealthProof verify + HashService |
| distributeReward | Simulated tx | Reward ABI |
| Read history | Static timeline/table | ABI getters → events → Mock fallback |

## Visual Effects — Prototype vs Production

| Effect | Prototype | Must in production |
|--------|-----------|-------------------|
| Landing hero gradient + fade-up | CSS | Yes |
| Passport card holographic border | CSS | Yes |
| VERIFIED stamp rotation | CSS | Yes |
| Value card hover lift | CSS | Yes |
| Demo Mode banner | Static | Yes, conditional |
| Tx step animation | JS timeout | Yes, real states |

## Design Tokens (from Design Spec)

- Primary: `#0D9488`
- Hero bg: `#0F172A`
- Verified: `#059669`
- Demo accent: `#7C3AED`
- Fonts: DM Sans + IBM Plex Mono

## Validation Checklist

- [x] Opens in browser without build
- [x] 5 pages navigable
- [x] Connect Wallet flow works
- [x] English UI throughout
- [x] Demo Mode clearly labelled
- [x] No fake Explorer links in demo tx
- [x] Passport card as visual anchor
- [x] 3+ rows in access/reward tables
- [x] 3+ timeline items in proof history
