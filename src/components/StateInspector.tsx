import React, { useState } from 'react';
import { EyeOff, Eye, ShieldCheck, ArrowRight, Lock, Globe, AlertTriangle } from 'lucide-react';
import { NewMoonSecretContract } from '../contract-adapter/NewMoonSecretContract';

export const StateInspector: React.FC = () => {
  const [contract] = useState(() => new NewMoonSecretContract('midnight1qq4ced33cac1a27dbc08c3a6f1c74af0c933c5', {
    secretScore: 780n,
    secretSalt: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c'
  }));

  const [inputScore, setInputScore] = useState(780);
  const [thresholdScore, setThresholdScore] = useState(700);
  const [isExecuting, setIsExecuting] = useState(false);
  const [executionError, setExecutionError] = useState<string | null>(null);
  const [lastResult, setLastResult] = useState<any>(null);

  const handleExecuteTransition = async () => {
    setIsExecuting(true);
    setExecutionError(null);

    contract.setWitness({
      secretScore: BigInt(inputScore),
      secretSalt: '9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c'
    });

    try {
      const res = await contract.verifyAndDisclose(BigInt(thresholdScore));
      setLastResult(res);
    } catch (err: any) {
      setExecutionError(err.message);
    } finally {
      setIsExecuting(false);
    }
  };

  const publicState = contract.getPublicState();
  const witnessSnapshot = contract.getPrivateWitnessSnapshot();

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Visualizer Title */}
      <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(16, 20, 31, 0.9), rgba(30, 27, 75, 0.4))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
          <ShieldCheck size={26} color="var(--primary-accent)" />
          <h2 style={{ fontSize: '1.4rem' }}>Public State vs Private Witness Architecture</h2>
        </div>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.92rem' }}>
          Midnight separates smart contract memory into <strong style={{ color: 'var(--purple-accent)' }}>Private Witness</strong> (computed locally inside client ZK prover) and <strong style={{ color: 'var(--primary-accent)' }}>Public Ledger State</strong> (recorded on-chain). Developers use <code style={{ color: '#38bdf8' }}>disclose()</code> explicitly to select what data becomes public.
        </p>
      </div>

      {/* Interactive Control Panel & Side by Side Comparison */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        
        {/* Box 1: Private Local Witness */}
        <div className="glass-panel" style={{ borderColor: 'rgba(168, 85, 247, 0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Lock size={20} color="var(--purple-accent)" />
              <h3 style={{ fontSize: '1.1rem', color: '#c084fc' }}>Private Witness (Local Only)</h3>
            </div>
            <span className="badge badge-purple"><EyeOff size={12} /> Hidden from Ledger</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.25rem' }}>
            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                Private Score (Witness Variable)
              </label>
              <input 
                type="number" 
                value={inputScore}
                onChange={(e) => setInputScore(Number(e.target.value))}
                style={{
                  width: '100%',
                  background: 'rgba(6, 9, 15, 0.8)',
                  border: '1px solid rgba(168, 85, 247, 0.3)',
                  color: '#fff',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '8px',
                  fontFamily: 'var(--font-mono)'
                }}
              />
            </div>

            <div>
              <label style={{ fontSize: '0.85rem', color: 'var(--text-muted)', display: 'block', marginBottom: '0.35rem' }}>
                Compliance Threshold (Public Circuit Input)
              </label>
              <input 
                type="number" 
                value={thresholdScore}
                onChange={(e) => setThresholdScore(Number(e.target.value))}
                style={{
                  width: '100%',
                  background: 'rgba(6, 9, 15, 0.8)',
                  border: '1px solid rgba(56, 189, 248, 0.3)',
                  color: '#fff',
                  padding: '0.6rem 0.8rem',
                  borderRadius: '8px',
                  fontFamily: 'var(--font-mono)'
                }}
              />
            </div>
          </div>

          <div className="code-box" style={{ fontSize: '0.8rem', marginBottom: '1rem' }}>
            <div><strong>Raw Private Witness Value:</strong> {inputScore}</div>
            <div><strong>Salt:</strong> 9f8e7d6c5b4a3f2e1d0c9b8a7f6e5d4c</div>
            <div style={{ marginTop: '0.5rem', color: 'var(--purple-accent)' }}>
              {witnessSnapshot.secretScoreMasked}
            </div>
          </div>

          <button className="btn-primary" onClick={handleExecuteTransition} disabled={isExecuting} style={{ width: '100%', justifyContent: 'center' }}>
            <ArrowRight size={16} /> {isExecuting ? 'Generating ZK Proof...' : 'Execute disclose() & Mutate State'}
          </button>

          {executionError && (
            <div style={{ marginTop: '1rem', background: 'rgba(239, 68, 68, 0.15)', border: '1px solid rgba(239, 68, 68, 0.4)', borderRadius: '8px', padding: '0.75rem', color: '#fca5a5', fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <AlertTriangle size={18} /> {executionError}
            </div>
          )}
        </div>

        {/* Box 2: Public Blockchain Ledger State */}
        <div className="glass-panel" style={{ borderColor: 'rgba(56, 189, 248, 0.4)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <Globe size={20} color="var(--primary-accent)" />
              <h3 style={{ fontSize: '1.1rem', color: '#38bdf8' }}>Public Ledger State (On-Chain)</h3>
            </div>
            <span className="badge badge-cyan"><Eye size={12} /> Visible to All</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="code-box" style={{ fontSize: '0.85rem' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>publicVerificationCount (Uint64):</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 700, color: 'var(--success-green)' }}>
                {publicState.publicVerificationCount.toString()}
              </div>
            </div>

            <div className="code-box" style={{ fontSize: '0.82rem', wordBreak: 'break-all' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>lastVerifiedCommitment (Bytes32):</div>
              <div style={{ color: 'var(--primary-accent)', fontFamily: 'var(--font-mono)' }}>
                {publicState.lastVerifiedCommitment}
              </div>
            </div>

            <div className="code-box" style={{ fontSize: '0.85rem' }}>
              <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>minComplianceScore (Uint64):</div>
              <div style={{ fontWeight: 600 }}>{publicState.minComplianceScore.toString()}</div>
            </div>
          </div>

          {lastResult && (
            <div style={{ marginTop: '1rem', background: 'rgba(34, 197, 94, 0.12)', border: '1px solid rgba(34, 197, 94, 0.3)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.82rem' }}>
              <div style={{ color: 'var(--success-green)', fontWeight: 600, marginBottom: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <ShieldCheck size={16} /> disclose() Execution Summary
              </div>
              <div>• <strong>Raw Secret Score Disclosed:</strong> <span style={{ color: '#fca5a5' }}>FALSE (0% revealed)</span></div>
              <div>• <strong>Pass Status Disclosed:</strong> <span style={{ color: '#4ade80' }}>TRUE (Passed)</span></div>
              <div>• <strong>SHA256 Commitment:</strong> <span style={{ color: '#38bdf8' }}>{lastResult.publicCommitment.substring(0, 18)}...</span></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
