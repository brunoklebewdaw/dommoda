'use client';

import { useState, Suspense } from 'react';
import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Link from 'next/link';
import Image from 'next/image';

const products = [
  { id: '1', name: 'Oxford Classic', collection: 'Essentials', price: 'R$ 450', image: 'https://picsum.photos/seed/oxford/600/800' },
  { id: '2', name: 'Silk Noir', collection: 'Premium', price: 'R$ 890', image: 'https://picsum.photos/seed/silk/600/800' },
  { id: '3', name: 'Linen Breeze', collection: 'Essentials', price: 'R$ 520', image: 'https://picsum.photos/seed/linen/600/800' },
  { id: '4', name: 'Velvet Midnight', collection: 'Limited Edition', price: 'R$ 1.200', image: 'https://picsum.photos/seed/velvet/600/800' },
  { id: '5', name: 'Cotton Pure', collection: 'Essentials', price: 'R$ 480', image: 'https://picsum.photos/seed/cotton/600/800' },
  { id: '6', name: 'Cashmere Blend', collection: 'Premium', price: 'R$ 1.500', image: 'https://picsum.photos/seed/cashmere/600/800' },
];

export default function Produtos() {
  return (
    <main className="relative w-full min-h-screen bg-dom-black">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-5xl font-serif text-dom-white mb-4">Catálogo</h1>
            <div className="w-12 h-[1px] bg-dom-gold"></div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="flex space-x-6 mt-8 md:mt-0"
          >
            <button className="text-xs uppercase tracking-widest text-dom-gold border-b border-dom-gold pb-1">Todos</button>
            <button className="text-xs uppercase tracking-widest text-dom-gray hover:text-dom-white transition-colors">Essentials</button>
            <button className="text-xs uppercase tracking-widest text-dom-gray hover:text-dom-white transition-colors">Premium</button>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1, ease: "easeOut" }}
              className="group"
            >
              <Link href={`/produtos/${product.id}`} className="block hover-trigger">
                <div className="relative w-full aspect-[3/4] mb-6 overflow-hidden bg-dom-gray-dark">
                  <Image 
                    src={product.image} 
                    alt={product.name}
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  {/* In a real app, we could swap to a 3D model on hover here, but for performance, a video or image sequence is better for catalog hover. We'll stick to a simple scale for now to keep it elegant. */}
                  <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-500" />
                </div>
                
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-serif text-dom-white mb-1 group-hover:text-dom-gold transition-colors">{product.name}</h3>
                    <p className="text-xs uppercase tracking-widest text-dom-gray">{product.collection}</p>
                  </div>
                  <span className="text-sm text-dom-white font-light">{product.price}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </main>
  );
}
