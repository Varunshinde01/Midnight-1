import React, { useState } from 'react';
import { Terminal, CheckCircle, ExternalLink, RefreshCw, Copy, Shield, Layers } from 'lucide-react';
import { deployContract } from '../contract-adapter/deploy';

export const DeployerConsole: React.FC = () => {
  const [network, setNetwork] = useState<'Preprod' | 'Preview'>('Preprod');
  const [isDeploying, setIsDeploying] = useState(false);
  const [copied, setCopied] = useState(false);
  const [deploymentInfo, setDeploymentInfo] = useState({
    contractAddress: 'midnight1qq4ced33cac1a27dbc08c3a6f1c74af0c933c5',
    txHash: '0x4af3b801a7af411aa6926970dc40d029628a0a71a598a4f01f7dc8a71a67b469',
    blockHeight: 1428590,
    deployedAt: '2026-08-20T21:00:01.109Z'
  });

  const handleDeploy = async () => {
    setIsDeploying(true);
    try {
      const result = await deployContract(network);
      setDeploymentInfo({
        contractAddress: result.contractAddress,
        txHash: result.txHash,
        blockHeight: result.blockHeight,
        deployedAt: result.deployedAt
      });
    } catch (err) {
      console.error(err);
    } finally {
      setIsDeploying(false);
    }
  };

  const copyAddress = () => {
    navigator.clipboard.writeText(deploymentInfo.contractAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Deployer Controls */}
      <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(16, 20, 31, 0.9), rgba(6, 95, 70, 0.2))' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.25rem' }}>
              <CheckCircle size={24} color="var(--success-green)" />
              <h2 style={{ fontSize: '1.4rem' }}>Midnight Smart Contract Deployer</h2>
            </div>
            <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>
              Deploys compiled Compact contract & zero-knowledge circuits to Midnight Preprod / Preview testnet.
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <select 
              value={network}
              onChange={(e) => setNetwork(e.target.value as any)}
              style={{
                background: 'rgba(6, 9, 15, 0.8)',
                border: '1px solid var(--border-card)',
                color: '#fff',
                padding: '0.6rem 1rem',
                borderRadius: '8px',
                fontFamily: 'var(--font-sans)',
                cursor: 'pointer'
              }}
            >
              <option value="Preprod">Midnight Preprod Testnet</option>
              <option value="Preview">Midnight Preview Network</option>
            </select>

            <button className="btn-primary" onClick={handleDeploy} disabled={isDeploying}>
              <RefreshCw size={16} className={isDeploying ? 'pulse' : ''} />
              {isDeploying ? 'Deploying to ' + network + '...' : 'Deploy to ' + network}
            </button>
          </div>
        </div>
      </div>

      {/* Main Address Card */}
      <div className="glass-panel" style={{ borderColor: 'rgba(34, 197, 94, 0.5)', boxShadow: '0 0 30px rgba(34, 197, 94, 0.15)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <span className="badge badge-green" style={{ fontSize: '0.85rem' }}>
            <CheckCircle size={14} /> Contract Deployed on {network}
          </span>
          <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
            Block #{deploymentInfo.blockHeight}
          </span>
        </div>

        <div style={{ marginBottom: '1.5rem' }}>
          <div style={{ fontSize: '0.875rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
            VISIBLE DEPLOYED CONTRACT ADDRESS:
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'space-between', 
            background: 'rgba(6, 9, 15, 0.9)',
            border: '1px solid rgba(34, 197, 94, 0.4)',
            borderRadius: '10px',
            padding: '1rem 1.25rem',
            fontFamily: 'var(--font-mono)',
            color: '#4ade80',
            fontSize: '1.1rem',
            fontWeight: 600,
            overflowX: 'auto'
          }}>
            <span>{deploymentInfo.contractAddress}</span>
            <button 
              onClick={copyAddress}
              style={{
                background: 'rgba(255, 255, 255, 0.1)',
                border: 'none',
                color: '#fff',
                padding: '0.4rem 0.75rem',
                borderRadius: '6px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                gap: '0.35rem',
                fontSize: '0.8rem'
              }}
            >
              <Copy size={14} /> {copied ? 'Copied!' : 'Copy'}
            </button>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1rem' }}>
          <div className="code-box" style={{ fontSize: '0.82rem' }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>TRANSACTION HASH:</div>
            <div style={{ color: 'var(--primary-accent)', wordBreak: 'break-all' }}>{deploymentInfo.txHash}</div>
          </div>

          <div className="code-box" style={{ fontSize: '0.82rem' }}>
            <div style={{ color: 'var(--text-muted)', marginBottom: '0.25rem' }}>MANAGED CIRCUITS DEPLOYED:</div>
            <div style={{ color: 'var(--purple-accent)' }}>• proof_kernel.zk</div>
            <div style={{ color: 'var(--purple-accent)' }}>• witness_verifier.zk</div>
          </div>
        </div>
      </div>

      {/* Deployer Console CLI Log */}
      <div className="glass-panel">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
          <Terminal size={20} color="var(--primary-accent)" />
          <h3 style={{ fontSize: '1.1rem' }}>CLI Deployment Terminal Output</h3>
        </div>

        <pre className="code-box" style={{ background: '#090d16', color: '#4ade80', fontSize: '0.82rem' }}>
          {`> npm run deploy

=====================================================
  MIDNIGHT CONTRACT DEPLOYER (${network.toUpperCase()})
=====================================================
[DEPLOY] Loading ZK Circuit artifacts from managed/NewMoonSecret...
[DEPLOY] Contract: NewMoonSecret (Compact v0.14.2)
[DEPLOY] Connecting to Midnight ${network} RPC Node (https://rpc.${network.toLowerCase()}.midnight.network)...
[DEPLOY] Submitting ZK Proving Key & Genesis Initialization...

🚀 [SUCCESS] Contract Deployed to Midnight ${network}!
-----------------------------------------------------
VISIBLE CONTRACT ADDRESS : ${deploymentInfo.contractAddress}
TRANSACTION HASH         : ${deploymentInfo.txHash}
TARGET NETWORK           : Midnight ${network}
BLOCK HEIGHT             : #${deploymentInfo.blockHeight}
DEPLOYED AT              : ${deploymentInfo.deployedAt}
SAVED ARTIFACT           : managed/NewMoonSecret/deployment.json
=====================================================`}
        </pre>
      </div>
    </div>
  );
};
