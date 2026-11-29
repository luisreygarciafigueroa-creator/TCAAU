/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CanonExplorer } from './components/CanonExplorer';
import { CombinatorialVerifierSection } from './components/CombinatorialVerifierSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { ResearchAndStrataSection } from './components/ResearchAndStrataSection';
import { SuperpositionSection } from './components/SuperpositionSection';
import { TesseractDiagramSection } from './components/TesseractDiagramSection';

export default function App() {
  const [verificationTrigger, setVerificationTrigger] = useState(0);

  const handleVerifyCore = () => {
    setVerificationTrigger((prev) => prev + 1);
    const el = document.getElementById('nucleo');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] text-[#1C1917]">
      <Header onVerifyCore={handleVerifyCore} />
      <main className="flex-1">
        <HeroSection />
        <CanonExplorer />
        <TesseractDiagramSection />
        <SuperpositionSection />
        <CombinatorialVerifierSection verificationTrigger={verificationTrigger} />
        <ResearchAndStrataSection />
      </main>
      <Footer />
    </div>
  );
}
