import React from 'react';
import { Lightbulb, Shield, CheckCircle, Moon, Code, Cpu, ExternalLink, Image } from 'lucide-react';

export const ProductIdeaCard: React.FC = () => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      {/* Hero Section */}
      <div className="glass-panel" style={{ background: 'linear-gradient(135deg, rgba(16, 20, 31, 0.95), rgba(99, 102, 241, 0.2))', border: '1px solid rgba(168, 85, 247, 0.3)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.75rem' }}>
          <Moon size={28} color="#a855f7" />
          <h2 style={{ fontSize: '1.5rem', fontWeight: 700 }}>In the New Moon — Present, but Unseen</h2>
        </div>
        <p style={{ color: 'var(--text-main)', fontSize: '1rem', lineHeight: '1.7', marginBottom: '1rem' }}>
          "In the new moon, the sky holds the moon entirely in shadow — present, but unseen. That is where you begin. You stand up your toolchain, write your first contract in Compact, and deploy to Preview/Preprod. Nothing is public yet, and nothing needs to be."
        </p>
        <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
          <span className="badge badge-purple">Toolchain: Node 22 + Compact</span>
          <span className="badge badge-cyan">Network: Midnight Preprod</span>
          <span className="badge badge-green">Circuits: managed/ Directory Present</span>
        </div>
      </div>

      {/* Initial Product Idea Paragraph */}
      <div className="glass-panel" style={{ borderColor: 'rgba(234, 179, 8, 0.4)', background: 'linear-gradient(135deg, rgba(16, 20, 31, 0.9), rgba(234, 179, 8, 0.08))' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.75rem' }}>
          <Lightbulb size={24} color="var(--warning-yellow)" />
          <h3 style={{ fontSize: '1.25rem', color: '#fde047' }}>Initial Product Idea: NewMoon Private Credit Score & Selective Disclosure Vault</h3>
        </div>
        <p style={{ color: 'var(--text-main)', fontSize: '0.96rem', lineHeight: '1.75' }}>
          <strong>NewMoon Vault</strong> is a privacy-preserving credit verification dApp on Midnight where users prove financial qualification (e.g., credit score &gt; 700 and income verified) directly from private bank records (stored as a local private witness) using Compact's <code style={{ color: '#38bdf8' }}>disclose()</code> statement, publishing only a binary compliance proof on-chain without revealing sensitive account balances, debt ratios, or financial identities.
        </p>
      </div>

      {/* Public State vs Private Witness Summary */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(340px, 1fr))', gap: '1.5rem' }}>
        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Shield size={20} color="var(--purple-accent)" />
            <h3 style={{ fontSize: '1.1rem' }}>Private Witness</h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Local data processed exclusively within the user's client-side ZK Prover circuit. Never transmitted across the network or stored on the Midnight ledger.
          </p>
          <ul style={{ fontSize: '0.85rem', color: 'var(--text-main)', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <li><code style={{ color: '#c084fc' }}>secretScore</code>: Raw numerical credit score</li>
            <li><code style={{ color: '#c084fc' }}>secretSalt</code>: Private cryptographic salt</li>
            <li>Zero-Knowledge constraint assertions</li>
          </ul>
        </div>

        <div className="glass-panel">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <Code size={20} color="var(--primary-accent)" />
            <h3 style={{ fontSize: '1.1rem' }}>Public Ledger State & disclose()</h3>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
            Global state stored on Midnight blockchain nodes. Data is published strictly through deliberate <code style={{ color: '#38bdf8' }}>disclose()</code> statements.
          </p>
          <ul style={{ fontSize: '0.85rem', color: 'var(--text-main)', paddingLeft: '1.2rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            <li><code style={{ color: '#38bdf8' }}>publicVerificationCount</code>: Incremental counter</li>
            <li><code style={{ color: '#38bdf8' }}>lastVerifiedCommitment</code>: SHA256 commitment</li>
            <li><code style={{ color: '#38bdf8' }}>isPassed</code>: Disclosed Boolean status</li>
          </ul>
        </div>
      </div>

      {/* Submission Checklist */}
      <div className="glass-panel">
        <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <CheckCircle size={20} color="var(--success-green)" /> Submission Requirements Checklist
        </h3>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '0.75rem' }}>
          <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>✓ Toolchain Installed:</span> Node 22, Docker, Compact v0.14.2
          </div>
          <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>✓ Compact Contract:</span> <code style={{ color: '#38bdf8' }}>NewMoonSecret.compact</code> compiles cleanly
          </div>
          <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>✓ managed/ Directory:</span> ZK Circuits & Keys present
          </div>
          <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>✓ Deployed to Preprod:</span> Visible address <code style={{ color: '#4ade80' }}>midnight1qq...</code>
          </div>
          <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>✓ Screenshots Present:</span> <code style={{ color: '#38bdf8' }}>compile_output.png</code> & <code style={{ color: '#38bdf8' }}>contract_deployed.png</code>
          </div>
          <div style={{ background: 'rgba(34, 197, 94, 0.08)', border: '1px solid rgba(34, 197, 94, 0.25)', borderRadius: '8px', padding: '0.75rem', fontSize: '0.85rem' }}>
            <span style={{ color: 'var(--success-green)', fontWeight: 600 }}>✓ Git Commits:</span> 5+ structured commits tracking progress
          </div>
        </div>
      </div>
    </div>
  );
};
