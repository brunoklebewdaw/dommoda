'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';

function PhoneIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-dom-gold">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
    </svg>
  );
}

function MapPinIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-dom-gold">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="text-dom-gold">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>
      <polyline points="15 3 21 3 21 9"/>
      <line x1="10" y1="14" x2="21" y2="3"/>
    </svg>
  );
}

export default function Contato() {
  return (
    <main className="relative w-full min-h-screen bg-dom-black">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto min-h-screen flex flex-col justify-center">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-6xl font-serif text-dom-white mb-6">Contato</h1>
            <div className="w-12 h-[1px] bg-dom-gold mb-12"></div>
            
            <div className="space-y-10">
              <div className="flex items-start space-x-4">
                <div className="mt-1">
                  <PhoneIcon />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-dom-gray mb-2">Atendimento Exclusivo</h3>
                  <p className="text-dom-white font-light text-lg">75 9941-6937</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="mt-1">
                  <MapPinIcon />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-dom-gray mb-2">Atelier</h3>
                  <p className="text-dom-white font-light text-lg">R. Castro Alves, 93 - Centro</p>
                  <p className="text-dom-white font-light text-lg">Ribeira do Pombal - BA, 48400-000</p>
                  <p className="text-dom-white font-light text-lg mb-4">Brasil</p>
                  
                  <div className="w-full h-48 md:h-56 border border-white/10 grayscale hover:grayscale-0 transition-all duration-700 overflow-hidden">
                    <iframe 
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3923.364415516086!2d-38.54011492412852!3d-10.471900989658518!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x714a600322d7a25%3A0x8e8b09062b1b3b1!2sR.%20Castro%20Alves%2C%2093%20-%20Centro%2C%20Ribeira%20do%20Pombal%20-%20BA%2C%2048400-000!5e0!3m2!1spt-BR!2sbr!4v1700000000000!5m2!1spt-BR!2sbr" 
                      width="100%" 
                      height="100%" 
                      style={{ border: 0 }} 
                      allowFullScreen={false} 
                      loading="lazy" 
                      referrerPolicy="no-referrer-when-downgrade"
                    ></iframe>
                  </div>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="mt-1">
                  <InstagramIcon />
                </div>
                <div>
                  <h3 className="text-xs uppercase tracking-[0.2em] text-dom-gray mb-2">Redes Sociais</h3>
                  <a 
                    href="https://www.instagram.com/dom.rosachic/" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="inline-flex items-center space-x-2 text-xs uppercase tracking-widest text-dom-white hover:text-dom-gold transition-colors hover-trigger"
                  >
                    <span>Instagram</span>
                    <ExternalLinkIcon />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="bg-dom-gray-dark/30 p-8 md:p-12 border border-white/5"
          >
            <form className="space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs uppercase tracking-widest text-dom-gray mb-2">Nome</label>
                <input type="text" className="w-full bg-transparent border-b border-white/20 pb-2 text-dom-white focus:outline-none focus:border-dom-gold transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-dom-gray mb-2">E-mail</label>
                <input type="email" className="w-full bg-transparent border-b border-white/20 pb-2 text-dom-white focus:outline-none focus:border-dom-gold transition-colors" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-dom-gray mb-2">Mensagem</label>
                <textarea rows={4} className="w-full bg-transparent border-b border-white/20 pb-2 text-dom-white focus:outline-none focus:border-dom-gold transition-colors resize-none"></textarea>
              </div>
              <button className="w-full border border-white/20 py-4 text-xs uppercase tracking-[0.2em] text-dom-white hover:bg-dom-white hover:text-dom-black transition-all duration-500 hover-trigger mt-8">
                Enviar Mensagem
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
