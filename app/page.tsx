'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Hero3D from '@/components/Hero3D';
import Link from 'next/link';

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="relative w-full min-h-screen bg-dom-black overflow-hidden">
      <Navbar />
      
      {/* 3D Background */}
      <Hero3D />

      {/* Content Overlay */}
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pointer-events-none px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1], delay: 0.5 }}
          className="text-center"
        >
          <h2 className="text-dom-gold text-xs md:text-sm uppercase tracking-[0.4em] mb-6 font-sans">
            A Essência da Elegância
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif text-dom-white mb-8 tracking-wider">
            DOM
          </h1>
          <p className="text-dom-gray text-sm md:text-base max-w-md mx-auto font-light leading-relaxed mb-12">
            Descubra a nova coleção de camisas hiper-realistas. 
            Onde a precisão digital encontra a alta costura.
          </p>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="pointer-events-auto"
          >
            <Link 
              href="/colecoes" 
              className="inline-block border border-dom-white/20 px-10 py-4 text-xs uppercase tracking-[0.2em] text-dom-white hover:bg-dom-white hover:text-dom-black transition-all duration-500 hover-trigger"
            >
              Explorar Coleção
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
        >
          <span className="text-[10px] uppercase tracking-[0.3em] text-dom-gray mb-4">Scroll</span>
          <div className="w-[1px] h-12 bg-dom-white/20 overflow-hidden">
            <motion.div 
              className="w-full h-1/2 bg-dom-gold"
              animate={{ y: [0, 48] }}
              transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            />
          </div>
        </motion.div>
      </div>

      {/* Section 2: Introduction */}
      <section className="relative z-10 w-full min-h-screen bg-dom-black flex items-center justify-center px-6 py-24">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
            className="text-3xl md:text-5xl font-serif text-dom-white mb-8 leading-tight"
          >
            A Arte do Detalhe
          </motion.h3>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-dom-gray text-lg md:text-xl font-light leading-relaxed"
          >
            Cada fibra, cada costura, renderizada com perfeição. Nossa visão de luxo transcende o físico, oferecendo uma experiência digital imersiva que honra a tradição da alfaiataria.
          </motion.p>
        </div>
      </section>
    </main>
  );
}
