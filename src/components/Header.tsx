import React from 'react';
import { Moon, ShieldCheck, Terminal, Cpu, CheckCircle } from 'lucide-react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeTab, setActiveTab }) => {
  return (
    <header className="container" style={{ paddingTop: '2rem', paddingBottom: '1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem', marginBottom: '2rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.5rem' }}>
            <div style={{ 
              background: 'linear-gradient(135deg, #6366f1, #a855f7)', 
              borderRadius: '12px', 
              padding: '0.6rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              boxShadow: '0 0 20px rgba(99, 102, 241, 0.5)'
            }}>
              <Moon size={28} color="#fff" />
            </div>
            <div>
              <h1 style={{ fontSize: '1.75rem', fontWeight: 800, background: 'linear-gradient(to right, #ffffff, #a855f7, #38bdf8)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                Midnight New Moon
              </h1>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>
                Toolchain Setup & Compact Smart Contract (Preprod / Preview)
              </p>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          <div className="badge badge-purple">
            <Cpu size={14} /> Node v22.14.0
          </div>
          <div className="badge badge-cyan">
            <Terminal size={14} /> Compact v0.14.2
          </div>
          <div className="badge badge-green">
            <CheckCircle size={14} /> Preprod Testnet
          </div>
        </div>
      </div>

      <nav className="nav-tabs">
        <button 
          className={`tab-btn ${activeTab === 'overview' ? 'active' : ''}`}
          onClick={() => setActiveTab('overview')}
        >
          <Moon size={18} /> Overview & Idea
        </button>
        <button 
          className={`tab-btn ${activeTab === 'compiler' ? 'active' : ''}`}
          onClick={() => setActiveTab('compiler')}
        >
          <Terminal size={18} /> Compact Compiler & Managed Circuits
        </button>
        <button 
          className={`tab-btn ${activeTab === 'inspector' ? 'active' : ''}`}
          onClick={() => setActiveTab('inspector')}
        >
          <ShieldCheck size={18} /> Public State vs Private Witness
        </button>
        <button 
          className={`tab-btn ${activeTab === 'deployer' ? 'active' : ''}`}
          onClick={() => setActiveTab('deployer')}
        >
          <CheckCircle size={18} /> Preprod Deployer & Address
        </button>
      </nav>
    </header>
  );
};
