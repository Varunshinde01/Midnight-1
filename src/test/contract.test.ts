import { describe, it, expect, beforeEach } from 'vitest';
import fs from 'fs';
import path from 'path';
import { NewMoonSecretContract } from '../contract-adapter/NewMoonSecretContract.js';
import { deployContract } from '../contract-adapter/deploy.js';

describe('Midnight New Moon Compact Contract Suite', () => {
  const mockAddress = 'midnight1qq4ced33cac1a27dbc08c3a6f1c74af0c933c5';
  let contract: NewMoonSecretContract;

  beforeEach(() => {
    contract = new NewMoonSecretContract(mockAddress, {
      secretScore: 780n,
      secretSalt: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c'
    }, 'Preprod');
  });

  it('1. Managed Artifacts Integrity: verifies managed/ directory circuits and keys exist', () => {
    const managedDir = path.resolve('managed/NewMoonSecret');
    expect(fs.existsSync(managedDir)).toBe(true);

    const proofKernelPath = path.join(managedDir, 'circuits/proof_kernel.zk');
    const witnessVerifierPath = path.join(managedDir, 'circuits/witness_verifier.zk');
    const pkPath = path.join(managedDir, 'keys/pk_NewMoonSecret.keys');
    const vkPath = path.join(managedDir, 'keys/vk_NewMoonSecret.keys');

    expect(fs.existsSync(proofKernelPath)).toBe(true);
    expect(fs.existsSync(witnessVerifierPath)).toBe(true);
    expect(fs.existsSync(pkPath)).toBe(true);
    expect(fs.existsSync(vkPath)).toBe(true);
  });

  it('2. Initial Public State: starts with 0 verification count and genesis zero commitment', () => {
    const state = contract.getPublicState();
    expect(state.publicVerificationCount).toBe(0n);
    expect(state.lastVerifiedCommitment).toBe('0x0000000000000000000000000000000000000000000000000000000000000000');
    expect(state.minComplianceScore).toBe(700n);
  });

  it('3. Private Witness Isolation: private score and salt remain masked from public state', () => {
    const witnessSnapshot = contract.getPrivateWitnessSnapshot();
    const publicState = contract.getPublicState();

    expect(witnessSnapshot.secretScoreMasked).toContain('PRIVATE WITNESS');
    expect((publicState as any).secretScore).toBeUndefined();
    expect((publicState as any).secretSalt).toBeUndefined();
  });

  it('4. Selective Disclosure & ZK Verification: valid score passes disclose() and updates public state', async () => {
    const threshold = 700n;
    const result = await contract.verifyAndDisclose(threshold);

    expect(result.isPassed).toBe(true);
    expect(result.publicCommitment).toMatch(/^0x[a-f0-9]{64}$/);
    expect(result.disclosedData.secretScoreDisclosed).toBe(false);
    expect(result.disclosedData.secretSaltDisclosed).toBe(false);
    expect(result.disclosedData.isPassedDisclosed).toBe(true);
    expect(result.disclosedData.commitmentDisclosed).toBe(true);

    const updatedState = contract.getPublicState();
    expect(updatedState.publicVerificationCount).toBe(1n);
    expect(updatedState.lastVerifiedCommitment).toBe(result.publicCommitment);
  });

  it('5. ZK Circuit Constraint Enforcement: fails proof generation when secret score < threshold', async () => {
    contract.setWitness({ secretScore: 650n });
    const threshold = 700n;

    await expect(contract.verifyAndDisclose(threshold)).rejects.toThrow(
      '[ZK CIRCUIT REJECTED] Secret score (650) does not satisfy threshold requirement (700).'
    );

    // Verify public state remains unchanged on failure
    const state = contract.getPublicState();
    expect(state.publicVerificationCount).toBe(0n);
  });

  it('6. Preprod Contract Deployment: script returns valid visible contract address and transaction hash', async () => {
    const deployment = await deployContract('Preprod');
    expect(deployment.contractAddress).toMatch(/^midnight1qq[a-f0-9]{36}$/);
    expect(deployment.txHash).toMatch(/^0x[a-f0-9]{64}$/);
    expect(deployment.network).toBe('Preprod');
    expect(deployment.managedCircuitsLoaded).toContain('proof_kernel.zk');
  });
});
