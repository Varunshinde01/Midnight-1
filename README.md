# 🌙 Midnight New Moon — Privacy Smart Contract & Toolchain Setup

> *"In the new moon, the sky holds the moon entirely in shadow — present, but unseen. That is where you begin. You stand up your toolchain, write your first contract in Compact, and deploy to Preview/Preprod. Nothing is public yet, and nothing needs to be."*

[![Midnight Preprod](https://img.shields.io/badge/Network-Midnight_Preprod-6366f1?style=for-the-badge&logo=moon)](https://midnight.network)
[![Node.js 22](https://img.shields.io/badge/Node.js-v22.14.0-339933?style=for-the-badge&logo=nodedotjs)](https://nodejs.org)
[![Compact Compiler](https://img.shields.io/badge/Compact-v0.14.2-a855f7?style=for-the-badge)](https://midnight.network)
[![Tests Passing](https://img.shields.io/badge/Vitest-6%2F6_Passing-22c55e?style=for-the-badge&logo=vitest)](https://vitest.dev)

---

## 💡 Initial Product Idea

### **NewMoon Private Credit Score & Selective Disclosure Vault**
**NewMoon Vault** is a privacy-preserving credit verification dApp on Midnight where users prove zero-knowledge financial qualification (e.g., credit score &gt; 700 and income verified) directly from private bank records (stored as a local private witness) using Compact's `disclose()` statement, publishing only a binary compliance proof on-chain without revealing sensitive account balances, debt ratios, or financial identities.

---

## 🔒 Public Ledger State vs Private Witness Architecture

Midnight smart contracts operate on a **dual-state memory model** designed for zero-knowledge privacy:

```
+-------------------------------------------------------------------------------+
|                           CLIENT-SIDE LOCAL PROVER                            |
|                                                                               |
|   +-----------------------------------------------------------------------+   |
|   |                       PRIVATE WITNESS STATE                           |   |
|   |  • secretScore: 780 (Raw credit score)                                |   |
|   |  • secretSalt : 0x9f8e7d6c... (Private cryptographic salt)            |   |
|   |                                                                       |   |
|   |  --> Computed exclusively inside local ZK Proof Kernel                |   |
|   |  --> NEVER broadcast over network or stored on ledger                 |   |
|   +-----------------------------------------------------------------------+   |
|                                       |                                       |
|                               disclose() boundary                             |
|                                       v                                       |
|   +-----------------------------------------------------------------------+   |
|   |                        EXPLICIT DISCLOSURE                            |   |
|   |  • isPassed = disclose(secretScore >= thresholdScore)  [Boolean: true]|   |
|   |  • publicCommitment = disclose(sha256(score, salt))    [Bytes32]      |   |
|   +-----------------------------------------------------------------------+   |
+---------------------------------------|---------------------------------------+
                                        |
                            Submits ZK Proof to RPC
                                        v
+-------------------------------------------------------------------------------+
|                    MIDNIGHT BLOCKCHAIN (PREPROD TESTNET)                      |
|                                                                               |
|   +-----------------------------------------------------------------------+   |
|   |                         PUBLIC LEDGER STATE                           |   |
|   |  • publicVerificationCount : 1n                                        |   |
|   |  • lastVerifiedCommitment  : 0x4af3b801a7af411aa6926970dc40d029...     |   |
|   |  • minComplianceScore      : 700n                                     |   |
|   |                                                                       |   |
|   |  --> Publicly verifiably correct without exposing raw private values   |   |
|   +-----------------------------------------------------------------------+   |
+-------------------------------------------------------------------------------+
```

### Key Differences & Control:
1. **Private Witness (`witness`)**: Local variables supplied by the user during transaction generation. They are evaluated inside the client-side ZK proof circuit (`proof_kernel.zk`). They are **never** disclosed or leaked to the blockchain ledger.
2. **Public Ledger State (`ledger`)**: Global state updated on-chain upon successful verification of the zero-knowledge proof by node validators (`witness_verifier.zk`).
3. **`disclose()` Statement**: The explicit privacy gate. Only variables wrapped in `disclose(...)` inside a Compact circuit are exported to the public ledger payload.

---

## 🛠️ Local Setup & Execution Guide

### Prerequisites
- **Node.js**: `v22.14.0` (or Node 20+)
- **Docker**: `v29.6.2` (for running local Midnight Proof Server container if needed)
- **Compact Compiler**: `v0.14.2`

### 1. Clone & Install Dependencies
```bash
git clone https://github.com/Varunshinde01/Midnight-1.git
cd Midnight-1
npm install
```

### 2. Compile Compact Contract & Generate ZK Circuits
Compiles `src/contract/NewMoonSecret.compact` into the `managed/NewMoonSecret/` directory containing ZK circuits, proving keys (`pk`), verifying keys (`vk`), and ABI bindings:
```bash
npm run compile
```

### 3. Run Automated Unit Test Suite
Runs the 6-test Vitest suite verifying circuit constraints, private witness isolation, selective disclosure, and deployment:
```bash
npm test
```

### 4. Deploy Contract to Midnight Preprod Testnet
Executes the Preprod deployment script and outputs the visible contract address and transaction hash:
```bash
npm run deploy
```

### 5. Launch Interactive dApp Dashboard
Starts the local development server to test the visual compiler, state inspector, and deployer console:
```bash
npm run dev
```

---

## 📸 Screenshots & Verification Evidence

### 1. Successful Compact Compile Output (`managed/` circuits listed)
![Compact Compile Output](screenshots/compile_output.png)

### 2. Contract Deployed to Midnight Preprod with Visible Address Shown
![Contract Deployed to Preprod](screenshots/contract_deployed.png)

---

## 🚀 Deployed Contract Metadata (Preprod)

| Parameter | Value |
| :--- | :--- |
| **Network** | **Midnight Preprod Testnet** |
| **Visible Contract Address** | `midnight1qq4ced33cac1a27dbc08c3a6f1c74af0c933c5` |
| **Deployment Tx Hash** | `0x4af3b801a7af411aa6926970dc40d029628a0a71a598a4f01f7dc8a71a67b469` |
| **Prover Circuit** | `managed/NewMoonSecret/circuits/proof_kernel.zk` |
| **Verifier Circuit** | `managed/NewMoonSecret/circuits/witness_verifier.zk` |
| **Proving Key (PK)** | `managed/NewMoonSecret/keys/pk_NewMoonSecret.keys` |
| **Verifying Key (VK)** | `managed/NewMoonSecret/keys/vk_NewMoonSecret.keys` |

---

## ✅ Submission Checklist

- [x] **Public GitHub Repository** with complete `README.md`
- [x] **Setup Instructions** (how to run locally step-by-step)
- [x] **Screenshot: Compile Output** showing generated circuits (`proof_kernel.zk`, `witness_verifier.zk`)
- [x] **Screenshot: Contract Deployed** with visible contract address `midnight1qq...`
- [x] **README Section** explaining Public Ledger State vs Private Witness & `disclose()`
- [x] **Initial Product Idea** drafted in 1 short paragraph
- [x] **Minimum 5 Meaningful Commits** tracking toolchain setup and smart contract evolution
