'use client';

import Link from 'next/link';
import Image from 'next/image';
import appIcon from '../../../imagens/app2.jpeg';
import { ArrowRight, Menu, X } from 'lucide-react';
import { useState, useRef, useEffect } from 'react';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  // Fecha ao clicar fora do menu
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinks = [
    { href: '#sobre', label: 'Sobre' },
    { href: '#funcionalidades', label: 'Funcionalidades' },
    { href: '#utilidade', label: 'Utilidades' },
    { href: '#contato', label: 'Contato' },
  ];

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-white/95 backdrop-blur-sm border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-6 h-full flex justify-between items-center">
          {/* Logo */}
          <Link href="/" className="flex items-center">
            <div className="bg-white w-10 h-10 rounded-lg flex items-center justify-center shadow-sm">
              <Image src={appIcon} alt="Gest" width={32} height={32} className="h-8 w-auto" />
            </div>
          </Link>

          {/* Menu Desktop */}
          <nav className="hidden md:flex items-center space-x-10">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                scroll={true}
                className="group relative text-black font-medium px-2 py-3 transition hover:text-blue-600"
              >
                {link.label}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-blue-400 group-hover:w-full transition-all duration-500" />
              </Link>
            ))}
          </nav>

          {/* Botão Baixar - Desktop */}
          <a
            href="https://play.google.com/store/apps/details?id=com.seuapp.gest"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden md:flex bg-blue-500 hover:bg-blue-600 text-white font-bold px-8 py-3 rounded-xl transition shadow-lg items-center gap-2"
          >
            Baixar agora
            <ArrowRight className="w-5 h-5" />
          </a>

          {/* Ícone Menu Mobile */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden z-50 p-2"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
          </button>
        </div>
      </header>

      {/* MENU MOBILE - Quadrado azul abaixo do header, alinhado à direita */}
      <div
        ref={menuRef}
        className={`fixed top-20 right-0 w-80 bg-blue-600 shadow-2xl overflow-hidden transition-all duration-300 ease-out origin-top-right md:hidden z-40 ${
          mobileMenuOpen
            ? 'max-h-screen opacity-100 scale-100'
            : 'max-h-0 opacity-0 scale-95 pointer-events-none'
        }`}
      >
        <nav className="flex flex-col px-8 py-8 space-y-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              scroll={true}
              onClick={() => setMobileMenuOpen(false)}
              className="text-white text-lg font-medium hover:text-blue-100 transition py-2 border-b border-blue-500/30 last:border-0"
            >
              {link.label}
           
            </Link>
          ))}

          <a
            href="https://play.google.com/store/apps/details?id=com.seuapp.gest"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 bg-white text-blue-600 hover:bg-gray-100 font-bold px-10 py-4 rounded-xl transition shadow-lg flex items-center justify-center gap-3 text-lg"
            onClick={() => setMobileMenuOpen(false)}
          >
            Baixar agora
            <ArrowRight className="w-6 h-6" />
          </a>
        </nav>
      </div>
    </>
  );
}