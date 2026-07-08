# Petally — Interface Contracts

> **Authority:** Frontend Mock and contract integration alignment.  
> **Scope:** V1 has **no REST backend**. All interfaces are **frontend service-layer** and **smart-contract** contracts.  
> **Rule:** Final ABI overrides method binding; DTO shapes below are logical contracts until ABI JSON is wired.

---

## General Conventions

### Unified Service Result

All frontend services return:

**Success:**

```json
{
  "code": 200,
  "message": "success",
  "data": { }
}
```

**Error:**

```json
{
  "code": 400,
  "message": "Human-readable English error",
  "data": null
}
```

**Error codes:**

| code | Meaning |
|------|---------|
| 200 | Success |
| 400 | Validation error (form, hash, params) |
| 401 | Wallet not connected |
| 403 | Wrong network or insufficient permission |
| 409 | Contract revert / business rule failure |
| 503 | RPC unavailable |

### Demo Mode Flag

When `VITE_USE_MOCK=true` or wallet unavailable, services set `data.demoMode: true`. UI must show **Demo Mode** banner. **No fake Explorer URLs.**

### Pagination (read lists)

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [],
    "total": 0,
    "page": 1,
    "page_size": 20
  }
}
```

---

## Wallet Adapter

### `WalletAdapter.connect()`

**Request:** none

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "address": "0x742d35Cc6634C0532925a3b844Bc454e4438f3a",
    "chainId": 31337,
    "demoMode": false
  }
}
```

**Response (401 — user rejected):**

```json
{
  "code": 401,
  "message": "Wallet connection rejected",
  "data": null
}
```

---

### `WalletAdapter.disconnect()`

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": { "disconnected": true }
}
```

---

### `WalletAdapter.getNetworkStatus()`

**Response (200 — correct network):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "chainId": 31337,
    "chainName": "PowerBlocks",
    "isTargetNetwork": true
  }
}
```

**Response (403 — wrong network):**

```json
{
  "code": 403,
  "message": "Please switch to PowerBlocks network",
  "data": {
    "chainId": 1,
    "chainName": "Ethereum Mainnet",
    "isTargetNetwork": false
  }
}
```

---

## Hash Service

### `HashService.computeProfileHash(input)`

**Request body:**

```json
{
  "name": "Max",
  "species": "Dog",
  "breed": "Golden Retriever",
  "birthDate": "2023-01-15"
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "hash": "0xa3f8c2e1b9d0476f8e2a1c3d5b7e9f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1",
    "algorithm": "SHA-256",
    "canonicalPayload": "{\"birthDate\":\"2023-01-15\",\"breed\":\"Golden Retriever\",\"name\":\"Max\",\"species\":\"Dog\"}"
  }
}
```

---

### `HashService.computePayloadHash(payload)`

**Request body:**

```json
{
  "payload": {
    "heartRate": 142,
    "alert": "Elevated HR",
    "ts": "2026-06-30T10:00:00Z"
  }
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "hash": "0x7e4b2f91a8c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3",
    "algorithm": "SHA-256"
  }
}
```

**Response (400):**

```json
{
  "code": 400,
  "message": "Invalid JSON payload",
  "data": null
}
```

---

## PetRegistry Service

Contract binding: architecture operation **register pet** / **read pet identity**. Exact Solidity name from ABI (expected: `registerPet`).

### `PetRegistryService.registerPet(input)`

**Request body:**

```json
{
  "name": "Max",
  "species": "Dog",
  "breed": "Golden Retriever",
  "birthDate": "2023-01-15",
  "profileHash": "0xa3f8c2e1b9d0476f8e2a1c3d5b7e9f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1"
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "petId": "42",
    "ownerWallet": "0x742d35Cc6634C0532925a3b844Bc454e4438f3a",
    "profileHash": "0xa3f8c2e1b9d0476f8e2a1c3d5b7e9f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1",
    "nftPassportId": "8842",
    "txHash": "0x9f2a8b1c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0",
    "demoMode": false
  }
}
```

**Response (409 — revert):**

```json
{
  "code": 409,
  "message": "Transaction reverted: PetAlreadyRegistered",
  "data": { "demoMode": false }
}
```

---

### `PetRegistryService.getPetIdentity(petId)`

**Request:** `petId` string query param, e.g. `"42"`

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "petId": "42",
    "displayName": "Max",
    "species": "Dog",
    "breed": "Golden Retriever",
    "ownerWallet": "0x742d35Cc6634C0532925a3b844Bc454e4438f3a",
    "profileHash": "0xa3f8c2e1b9d0476f8e2a1c3d5b7e9f0a2b4c6d8e0f1a3b5c7d9e1f3a5b7c9d1",
    "nftPassportId": "8842",
    "registeredAt": 1719744000,
    "demoMode": false
  }
}
```

**Response (404):**

```json
{
  "code": 404,
  "message": "Pet not found",
  "data": null
}
```

**Read priority:** ABI getter → emitted events → session mock with `demoMode: true`.

---

## AccessControl Service

Contract binding: **grant access** / **read access status**.

### `AccessControlService.grantAccess(input)`

**Request body:**

```json
{
  "petId": "42",
  "authorizedWallet": "0x8ba1f0429d881234567890abcdef1234567890ab",
  "role": "Veterinarian",
  "permissionScope": "Read Health Records",
  "expiryTime": 1798675200
}
```

`role` enum: `"Veterinarian"` | `"Insurer"`

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "petId": "42",
    "authorizedWallet": "0x8ba1f0429d881234567890abcdef1234567890ab",
    "role": "Veterinarian",
    "permissionScope": "Read Health Records",
    "expiryTime": 1798675200,
    "status": "Active",
    "txHash": "0x1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2",
    "demoMode": false
  }
}
```

**Response (409):**

```json
{
  "code": 409,
  "message": "Transaction reverted: NotPetOwner",
  "data": null
}
```

---

### `AccessControlService.listAccessStatus(petId)`

**Request:** `petId` = `"42"`

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [
      {
        "authorizedWallet": "0x8ba1f0429d881234567890abcdef1234567890ab",
        "role": "Veterinarian",
        "permissionScope": "Read Health Records",
        "expiryTime": 1798675200,
        "status": "Active"
      },
      {
        "authorizedWallet": "0x3c917a1b2c3d4e5f678901234567890abcdef1234",
        "role": "Insurer",
        "permissionScope": "Verify Claims",
        "expiryTime": 1798675200,
        "status": "Active"
      }
    ],
    "total": 2,
    "page": 1,
    "page_size": 20
  }
}
```

---

### `AccessControlService.checkAccess(input)` *(V1 if required by ABI)*

**Request body:**

```json
{
  "petId": "42",
  "wallet": "0x8ba1f0429d881234567890abcdef1234567890ab",
  "permissionScope": "Read Health Records"
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "allowed": true,
    "expiryTime": 1798675200
  }
}
```

**Response (200 — denied):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "allowed": false,
    "expiryTime": null
  }
}
```

Only implemented when present in final ABI.

---

## HealthProof Service

Contract binding: **submit AI alert proof**, **submit medical record proof**, **verify proof**, **read proof history**.

### `HealthProofService.submitAIAlertProof(input)`

**Request body:**

```json
{
  "petId": "42",
  "eventId": "evt-a1b2-c3d4-e5f6",
  "alertHash": "0x7e4b2f91a8c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3",
  "timestamp": 1719751200,
  "aiModelVersion": "v1.0-demo"
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "proofId": "proof-001",
    "type": "AIAlert",
    "txHash": "0x2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3",
    "demoMode": false
  }
}
```

---

### `HealthProofService.submitMedicalRecordProof(input)`

**Request body:**

```json
{
  "petId": "42",
  "eventId": "evt-m5n6-o7p8-q9r0",
  "medicalRecordHash": "0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0",
  "timestamp": 1719837600
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "proofId": "proof-002",
    "type": "MedicalRecord",
    "txHash": "0x3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4",
    "demoMode": false
  }
}
```

---

### `HealthProofService.verifyProof(input)`

**Request body:**

```json
{
  "petId": "42",
  "submittedHash": "0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0"
}
```

**Response (200 — match):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "result": "Match",
    "onChainHash": "0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0",
    "verifiedAt": 1719844800,
    "demoMode": false
  }
}
```

**Response (200 — mismatch):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "result": "Mismatch",
    "onChainHash": "0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0",
    "verifiedAt": 1719844800,
    "demoMode": false
  }
}
```

---

### `HealthProofService.listProofHistory(petId)`

**Request:** `petId` = `"42"`

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [
      {
        "proofId": "proof-001",
        "type": "AIAlert",
        "eventId": "evt-a1b2-c3d4-e5f6",
        "hash": "0x7e4b2f91a8c3d5e7f9a1b3c5d7e9f1a3b5c7d9e1f3a5b7c9d1e3f5a7b9c1d3",
        "timestamp": 1719751200,
        "aiModelVersion": "v1.0-demo"
      },
      {
        "proofId": "proof-002",
        "type": "MedicalRecord",
        "eventId": "evt-m5n6-o7p8-q9r0",
        "hash": "0x9c218a44b7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c3d2e1f0",
        "timestamp": 1719837600,
        "aiModelVersion": null
      }
    ],
    "total": 2,
    "page": 1,
    "page_size": 20
  }
}
```

---

## Reward Service

Contract binding: **distribute reward** / **read reward history**.

### `RewardService.distributeReward(input)`

**Request body:**

```json
{
  "recipientWallet": "0x742d35Cc6634C0532925a3b844Bc454e4438f3a",
  "contributionProofHash": "0x4d8e1c07f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8",
  "amount": "1000000000000000000"
}
```

`amount`: string uint256 wei (18 decimals assumed for $PET until ABI confirms).

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "recipientWallet": "0x742d35Cc6634C0532925a3b844Bc454e4438f3a",
    "amount": "1000000000000000000",
    "amountDisplay": "1.0",
    "symbol": "PET",
    "txHash": "0x4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d",
    "demoMode": false
  }
}
```

**Response (409):**

```json
{
  "code": 409,
  "message": "Transaction reverted: Unauthorized",
  "data": null
}
```

---

### `RewardService.listRewardHistory(recipientWallet?)`

**Request:** optional `recipientWallet` filter

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "items": [
      {
        "recipientWallet": "0x742d35Cc6634C0532925a3b844Bc454e4438f3a",
        "amount": "1000000000000000000",
        "amountDisplay": "1.0",
        "symbol": "PET",
        "contributionProofHash": "0x4d8e1c07f6a5b4c3d2e1f0a9b8c7d6e5f4a3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8",
        "distributedAt": 1719848400,
        "txHash": "0x5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e"
      }
    ],
    "total": 1,
    "page": 1,
    "page_size": 20
  }
}
```

---

## Transaction Feedback (UI State)

### `TxStore.getState()`

**Response (internal UI model):**

```json
{
  "status": "pending",
  "contractName": "PetRegistry",
  "functionName": "registerPet",
  "txHash": null,
  "explorerUrl": null,
  "errorMessage": null,
  "demoMode": true
}
```

`status` enum: `"idle"` | `"awaiting_signature"` | `"pending"` | `"success"` | `"failed"`

**Rules:**

- Set `explorerUrl` only when `demoMode` is false and `txHash` is real.
- When `demoMode` is true, `message` must include `"Demo Mode — Simulated transaction"`.

---

## AI Mock (Browser Only)

### `AIMockService.analyzeHealth(payload)`

**Request body:**

```json
{
  "payload": {
    "heartRate": 142,
    "species": "Dog"
  }
}
```

**Response (200):**

```json
{
  "code": 200,
  "message": "success",
  "data": {
    "alert": "Elevated HR",
    "severity": "warning",
    "aiModelVersion": "v1.0-demo",
    "demoMode": true
  }
}
```

No external API. Used only to populate mock JSON before `HashService.computePayloadHash`.

---

## Environment Variables

| Variable | Purpose |
|----------|---------|
| `VITE_USE_MOCK` | `"true"` → Mock contract services |
| `VITE_CHAIN_ID` | PowerBlocks chain ID |
| `VITE_RPC_URL` | JSON-RPC endpoint |
| `VITE_EXPLORER_URL` | Block explorer base URL |
| `VITE_PET_REGISTRY_ADDRESS` | PetRegistry deploy address |
| `VITE_ACCESS_CONTROL_ADDRESS` | AccessControl deploy address |
| `VITE_HEALTH_PROOF_ADDRESS` | HealthProof deploy address |
| `VITE_REWARD_ADDRESS` | Reward deploy address |
