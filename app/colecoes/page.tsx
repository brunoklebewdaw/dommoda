'use client';

import { useState } from 'react';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Image from 'next/image';

const collections = [
  {
    id: 'essentials',
    title: 'Essentials',
    description: 'O básico elevado à perfeição. Cortes clássicos para o dia a dia.',
    image: 'https://picsum.photos/seed/essentials/800/1200',
  },
  {
    id: 'premium',
    title: 'Premium',
    description: 'Tecidos exclusivos e acabamento impecável para ocasiões especiais.',
    image: 'https://picsum.photos/seed/premium/800/1200',
  },
  {
    id: 'limited',
    title: 'Limited Edition',
    description: 'Peças únicas, design arrojado e disponibilidade restrita.',
    image: 'https://picsum.photos/seed/limited/800/1200',
  }
];

export default function Colecoes() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <main className="relative w-full min-h-screen bg-dom-black">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="mb-20"
        >
          <h1 className="text-4xl md:text-6xl font-serif text-dom-white mb-6">Coleções</h1>
          <div className="w-12 h-[1px] bg-dom-gold mb-6"></div>
          <p className="text-dom-gray max-w-md font-light">
            Explore nossas linhas de camisas, cada uma desenhada com um propósito único e atenção obsessiva aos detalhes.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12">
          {collections.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.2, ease: "easeOut" }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group relative"
            >
              <Link href={`/produtos?colecao=${collection.id}`} className="block w-full aspect-[2/3] relative overflow-hidden hover-trigger">
                <div className="absolute inset-0 bg-dom-black/20 group-hover:bg-transparent transition-colors duration-700 z-10" />
                
                <motion.div
                  animate={{ scale: hoveredIndex === index ? 1.05 : 1 }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                  className="w-full h-full"
                >
                  <Image 
                    src={collection.image} 
                    alt={collection.title}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-1000"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>

                <div className="absolute bottom-0 left-0 w-full p-8 z-20 bg-gradient-to-t from-dom-black/90 to-transparent">
                  <h2 className="text-2xl font-serif text-dom-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {collection.title}
                  </h2>
                  <p className="text-dom-gray text-sm opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-500 delay-100">
                    {collection.description}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
