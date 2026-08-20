import React, { useState } from 'react';
import { Terminal, Folder, FileCode, Key, CheckCircle, RefreshCw, Layers } from 'lucide-react';

export const CompilerConsole: React.FC = () => {
  const [isCompiling, setIsCompiling] = useState(false);
  const [compiledTime, setCompiledTime] = useState('2026-08-20T21:00:10.000Z');

  const compactSource = `pragma language_version >= 0.14.0;

import CompactLanguage;

// Public ledger state stored on Midnight blockchain
export ledger publicVerificationCount: Uint<64>;
export ledger lastVerifiedCommitment: Bytes<32>;
export ledger minComplianceScore: Uint<64>;

// Private local witness (never sent to ledger; processed locally by ZK Prover)
export witness getPrivateWitnessScore(): Uint<64>;
export witness getPrivateWitnessSalt(): Bytes<32>;

// Circuits & Transitions
export circuit verifyAndDisclose(thresholdScore: Uint<64>): Boolean {
    let secretScore = getPrivateWitnessScore();
    let secretSalt = getPrivateWitnessSalt();

    assert secretScore >= thresholdScore "Score does not meet threshold requirement";

    let commitmentBytes = sha256(secretScore, secretSalt);

    // Deliberately disclose ONLY boolean status and commitment hash
    let isPassed = disclose(secretScore >= thresholdScore);
    let publicCommitment = disclose(commitmentBytes);

    publicVerificationCount = publicVerificationCount + 1n;
    lastVerifiedCommitment = publicCommitment;

    return isPassed;
}`;

  const triggerCompile = () => {
    setIsCompiling(true);
    setTimeout(() => {
      setIsCompiling(false);
      setCompiledTime(new Date().toISOString());
    }, 1200);
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(500px, 1fr))', gap: '1.5rem' }}>
      {/* Left: Compact Source Code */}
      <div className="glass-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FileCode size={20} color="var(--primary-accent)" />
            <h3 style={{ fontSize: '1.1rem' }}>src/contract/NewMoonSecret.compact</h3>
          </div>
          <span className="badge badge-purple">Compact v0.14.2</span>
        </div>

        <pre className="code-box" style={{ fontSize: '0.82rem', maxHeight: '420px', overflowY: 'auto' }}>
          <code>{compactSource}</code>
        </pre>
      </div>

      {/* Right: Managed/ Directory & Compiler Output */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <div className="glass-panel">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Terminal size={20} color="var(--purple-accent)" />
              <h3 style={{ fontSize: '1.1rem' }}>Compact Compiler Console</h3>
            </div>
            <button className="btn-secondary" onClick={triggerCompile} disabled={isCompiling} style={{ padding: '0.4rem 0.8rem', fontSize: '0.85rem' }}>
              <RefreshCw size={14} className={isCompiling ? 'pulse' : ''} /> {isCompiling ? 'Compiling...' : 'Run compact compile'}
            </button>
          </div>

          <pre className="code-box" style={{ background: '#090d16', borderColor: 'rgba(56, 189, 248, 0.2)', fontSize: '0.8rem', color: '#38bdf8' }}>
            {`> compact compile src/contract/NewMoonSecret.compact --output managed/

=====================================================
  MIDNIGHT COMPACT COMPILER v0.14.2 (New Moon Edition)
=====================================================
[INFO] Source Contract: NewMoonSecret.compact
[INFO] Parsing declarations & circuit constraints...
[COMPACT] Public Ledger States  : 3 declared
[COMPACT] Private Witnesses     : 2 declared
[COMPACT] Exported Circuits     : verifyAndDisclose()

✅ [SUCCESS] Compact Compilation Finished!
Timestamp: ${compiledTime}
-----------------------------------------------------
Output Directory: managed/NewMoonSecret/
Circuits Generated:
  1. managed/NewMoonSecret/circuits/proof_kernel.zk (Prover)
  2. managed/NewMoonSecret/circuits/witness_verifier.zk (Verifier)
Keys Generated:
  - Proving Key (PK) : pk_NewMoonSecret.keys (SHA256: 967a0733...)
  - Verifying Key (VK): vk_NewMoonSecret.keys (SHA256: 07a05306...)
ABI Schema: managed/NewMoonSecret/contract.json`}
          </pre>
        </div>

        {/* Managed Directory Structure Tree */}
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
            <Folder size={20} color="var(--warning-yellow)" />
            <h3 style={{ fontSize: '1.1rem' }}>Generated managed/ Directory Tree</h3>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', fontSize: '0.9rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '0.5rem' }}>
              <Folder size={16} color="var(--text-muted)" />
              <span style={{ fontWeight: 600, color: 'var(--primary-accent)' }}>managed/NewMoonSecret/</span>
            </div>
            
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '2rem' }}>
              <Layers size={15} color="var(--purple-accent)" />
              <span>circuits/</span>
            </div>
            <div style={{ paddingLeft: '3.5rem', color: 'var(--success-green)', fontSize: '0.85rem' }}>
              ├─ proof_kernel.zk <span style={{ color: 'var(--text-muted)' }}>(Prover zero-knowledge constraint circuit)</span>
            </div>
            <div style={{ paddingLeft: '3.5rem', color: 'var(--success-green)', fontSize: '0.85rem' }}>
              └─ witness_verifier.zk <span style={{ color: 'var(--text-muted)' }}>(On-chain ZK verifier circuit)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '2rem' }}>
              <Key size={15} color="var(--warning-yellow)" />
              <span>keys/</span>
            </div>
            <div style={{ paddingLeft: '3.5rem', color: 'var(--text-main)', fontSize: '0.85rem' }}>
              ├─ pk_NewMoonSecret.keys <span style={{ color: 'var(--text-muted)' }}>(Proving Key - 256 bytes)</span>
            </div>
            <div style={{ paddingLeft: '3.5rem', color: 'var(--text-main)', fontSize: '0.85rem' }}>
              └─ vk_NewMoonSecret.keys <span style={{ color: 'var(--text-muted)' }}>(Verifying Key - 128 bytes)</span>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', paddingLeft: '2rem', color: 'var(--text-muted)', fontSize: '0.85rem' }}>
              <FileCode size={15} />
              <span>contract.json & index.cjs (ABI exports)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
