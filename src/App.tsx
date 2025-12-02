import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import HomePage from './components/HomePage';
import NPDPage from './components/NPDPage';
import KnowledgeBasePage from './components/KnowledgeBasePage';
import ProductsPage from './components/ProductsPage';
import Layout from './components/Layout';
import Header from './components/Header';
import HelloPage from './components/HelloPage';
import './index.css';

type ModeType = 'manual' | 'agent';

function App() {
  const [mode, setMode] = useState<ModeType>('manual'); // 'manual' or 'agent'

  const handleModeChange = (newMode: ModeType) => {
    setMode(newMode);
  };

  return (
    <BrowserRouter>
      <div className="flex flex-col w-full h-screen overflow-hidden bg-background">
        <Header mode={mode} onModeChange={handleModeChange} />

        <div className="relative flex-1 w-full overflow-hidden">
          {/* Manual View Transition */}
          <div
            className={`
              absolute top-0 left-0 w-full h-full 
              transition-all duration-400 ease-in-out 
              bg-background
              ${mode === 'manual'
                ? 'opacity-100 pointer-events-auto z-10 translate-x-0 scale-100'
                : 'opacity-0 pointer-events-none z-0 -translate-x-5 scale-95'}
            `}
          >
            <Routes>
              <Route path="/hello" element={<HelloPage />} />
              <Route path="/" element={<HomePage />} />
              <Route path="/npd" element={<NPDPage />} />
              <Route path="/products" element={<ProductsPage />} />
            </Routes>
          </div>

          {/* Agent View Transition */}
          <div
            className={`
              absolute top-0 left-0 w-full h-full 
              transition-all duration-400 ease-in-out 
              bg-background
              ${mode === 'agent'
                ? 'opacity-100 pointer-events-auto z-10 translate-x-0 scale-100'
                : 'opacity-0 pointer-events-none z-0 translate-x-5 scale-95'}
            `}
          >
            <Routes>
              <Route path="/" element={<Layout />} />
              <Route path="/knowledge-base" element={<KnowledgeBasePage />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

export default App;
