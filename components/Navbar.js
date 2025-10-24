'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import ThemeToggle from './ThemeToggle';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed w-full z-40 top-0 backdrop-blur-md ${scrolled ? 'bg-black/40' : 'bg-transparent'} transition-all`}>
      <div className="section-max flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-6">
          <Link href="/" className="text-white font-semibold text-lg">
            Savith
          </Link>
          <nav className="hidden md:flex gap-6 text-sm text-neutral-300">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#projects">Projects</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:block text-sm text-neutral-300">Asia/Jakarta</div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
