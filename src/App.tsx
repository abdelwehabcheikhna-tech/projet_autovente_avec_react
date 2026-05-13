/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Header from './components/Header';
import Home from './pages/Home';
import Sell from './pages/Sell';
import AdDetails from './pages/AdDetails';
import Compare from './pages/Compare';
import { useEffect } from 'react';
import { adService } from './services/adService';

export default function App() {
  useEffect(() => {
    adService.testConnection();
  }, []);

  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen bg-bg-main font-sans text-text-primary">
          <Header />
          <main className="container mx-auto px-4 py-8">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/sell" element={<Sell />} />
              <Route path="/ad/:id" element={<AdDetails />} />
              <Route path="/compare" element={<Compare />} />
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}
