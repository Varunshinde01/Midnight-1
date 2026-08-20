import React, { useState } from 'react';
import { Header } from './components/Header';
import { ProductIdeaCard } from './components/ProductIdeaCard';
import { CompilerConsole } from './components/CompilerConsole';
import { StateInspector } from './components/StateInspector';
import { DeployerConsole } from './components/DeployerConsole';

export const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('overview');

  return (
    <div>
      <Header activeTab={activeTab} setActiveTab={setActiveTab} />
      <main className="container">
        {activeTab === 'overview' && <ProductIdeaCard />}
        {activeTab === 'compiler' && <CompilerConsole />}
        {activeTab === 'inspector' && <StateInspector />}
        {activeTab === 'deployer' && <DeployerConsole />}
      </main>

      <footer className="container" style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid rgba(255, 255, 255, 0.08)', textAlign: 'center', fontSize: '0.85rem', color: 'var(--text-muted)' }}>
        <p>Midnight New Moon Toolchain & Contract Deployment • Privacy-First Zero-Knowledge Applications</p>
      </footer>
    </div>
  );
};

export default App;
