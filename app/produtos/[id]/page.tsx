'use client';

import { useState, Suspense, use } from 'react';
import { motion } from 'motion/react';
import { Canvas } from '@react-three/fiber';
import { Environment, PresentationControls, ContactShadows, MeshDistortMaterial, Float } from '@react-three/drei';
import Navbar from '@/components/Navbar';
import Link from 'next/link';

// Placeholder 3D Model for the product page
function ProductModel({ color }: { color: string }) {
  return (
    <Float speed={2} rotationIntensity={0.2} floatIntensity={0.5}>
      <mesh scale={1.5}>
        <torusKnotGeometry args={[1, 0.3, 256, 64]} />
        <MeshDistortMaterial 
          color={color} 
          envMapIntensity={2} 
          clearcoat={1} 
          clearcoatRoughness={0.2} 
          metalness={0.7} 
          roughness={0.3}
          distort={0.1}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export default function ProdutoDetalhe({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const [activeColor, setActiveColor] = useState('#1a1a1a');
  
  const colors = [
    { name: 'Noir', hex: '#1a1a1a' },
    { name: 'Blanc', hex: '#fcfcfc' },
    { name: 'Gold', hex: '#c5a059' },
    { name: 'Navy', hex: '#1a2b4c' },
  ];

  return (
    <main className="relative w-full min-h-screen bg-dom-black overflow-hidden flex flex-col md:flex-row">
      <Navbar />
      
      {/* 3D Viewer Area */}
      <div className="w-full md:w-2/3 h-[60vh] md:h-screen relative cursor-grab active:cursor-grabbing">
        <Canvas shadows camera={{ position: [0, 0, 5], fov: 45 }}>
          <color attach="background" args={['#050505']} />
          <ambientLight intensity={0.3} />
          <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
          
          <Suspense fallback={null}>
            <PresentationControls 
              global 
              rotation={[0, 0, 0]} 
              polar={[-0.4, 0.4]} 
              azimuth={[-Math.PI / 2, Math.PI / 2]} 
            >
              <ProductModel color={activeColor} />
            </PresentationControls>
            <ContactShadows position={[0, -2, 0]} opacity={0.5} scale={10} blur={2} far={4} color="#000000" />
            <Environment preset="studio" />
          </Suspense>
        </Canvas>
        
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.3em] text-dom-gray/50 pointer-events-none">
          Arraste para rotacionar
        </div>
      </div>

      {/* Product Info Area */}
      <div className="w-full md:w-1/3 min-h-[40vh] md:h-screen bg-dom-black flex flex-col justify-center px-8 md:px-16 py-12 md:py-0 z-10 border-l border-white/5">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <Link href="/produtos" className="text-[10px] uppercase tracking-widest text-dom-gray hover:text-dom-white mb-12 inline-block transition-colors hover-trigger">
            ← Voltar ao Catálogo
          </Link>
          
          <p className="text-xs uppercase tracking-[0.2em] text-dom-gold mb-4">Premium Collection</p>
          <h1 className="text-4xl md:text-5xl font-serif text-dom-white mb-6">Silk Noir</h1>
          <p className="text-xl text-dom-white font-light mb-8">R$ 890</p>
          
          <p className="text-sm text-dom-gray font-light leading-relaxed mb-12">
            Confeccionada com a mais pura seda, esta peça representa o ápice da alfaiataria digital. 
            O caimento perfeito encontra a textura inigualável em um design atemporal.
          </p>
          
          <div className="mb-12">
            <p className="text-xs uppercase tracking-widest text-dom-white mb-4">Cor: <span className="text-dom-gray ml-2">{colors.find(c => c.hex === activeColor)?.name}</span></p>
            <div className="flex space-x-4">
              {colors.map((color) => (
                <button
                  key={color.name}
                  onClick={() => setActiveColor(color.hex)}
                  className={`w-8 h-8 rounded-full border-2 transition-all duration-300 hover-trigger ${activeColor === color.hex ? 'border-dom-gold scale-110' : 'border-transparent hover:scale-110'}`}
                  style={{ backgroundColor: color.hex }}
                  aria-label={`Select ${color.name}`}
                />
              ))}
            </div>
          </div>
          
          <button className="w-full border border-dom-white/20 py-4 text-xs uppercase tracking-[0.2em] text-dom-white hover:bg-dom-white hover:text-dom-black transition-all duration-500 hover-trigger">
            Adicionar à Wishlist
          </button>
        </motion.div>
      </div>
    </main>
  );
}
