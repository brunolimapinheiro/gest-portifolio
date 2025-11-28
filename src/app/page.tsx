'use client';
import { ArrowRight, X } from 'lucide-react';
import { useEffect, useState } from 'react';

import About from './session/About';
import Features from './session/Features';
import Contact from './session/Contact';
import Main from './session/Main';
import Utility from './session/Utility';
import Cta from './session/Cta';
import { Footer } from './ui/Footer/Footer';
import Header from './ui/Header/Header';
import Pop_up from './ui/Pop_up/Pop_up';

export default function HomePage() {
  const [showExitIntent, setShowExitIntent] = useState(false);

  return (
    <>
      {/* HEADER SEM NENHUMA PROP */}
      <Header />

      {/* ESPAÇO PRO HEADER FIXO */}
      <div className="pt-20">
        <Main />
        <About id="sobre" />
        <Features id="funcionalidades" />
        <Utility id="utilidade" />
        <Contact id="contato" />
        <Cta id="cta" />
      </div>

      <Footer />

      {showExitIntent && <Pop_up setShowExitIntent={setShowExitIntent} />}
    </>
  );
}