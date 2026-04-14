'use client';

import { motion } from 'motion/react';
import Navbar from '@/components/Navbar';
import Image from 'next/image';
import { Canvas } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Environment } from '@react-three/drei';

function Subtle3DElement() {
  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
      <mesh scale={1.2}>
        <sphereGeometry args={[1, 64, 64]} />
        <MeshDistortMaterial 
          color="#c5a059" 
          envMapIntensity={1} 
          clearcoat={1} 
          clearcoatRoughness={0.2} 
          metalness={0.8} 
          roughness={0.2}
          distort={0.4}
          speed={1.5}
        />
      </mesh>
    </Float>
  );
}

export default function Sobre() {
  return (
    <main className="relative w-full min-h-screen bg-dom-black">
      <Navbar />
      
      <div className="pt-32 pb-24 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <h1 className="text-4xl md:text-6xl font-serif text-dom-white mb-6 leading-tight">
              A Tradição<br/>Encontra o Futuro
            </h1>
            <div className="w-12 h-[1px] bg-dom-gold mb-8"></div>
            
            <p className="text-dom-gray text-sm md:text-base font-light leading-relaxed mb-6">
              A DOM nasceu da obsessão pela perfeição e da paixão pela moda masculina. Nossa jornada começou com a visão de recriar a textura exata dos tecidos mais nobres, o caimento perfeito e a elegância atemporal da alfaiataria clássica.
            </p>
            <p className="text-dom-gray text-sm md:text-base font-light leading-relaxed mb-12">
              Inspirados pelas grandes maisons de luxo, cada peça que concebemos passa por um rigoroso processo de design. O resultado é uma experiência que transcende o vestir, tornando-se uma expressão de identidade e sofisticação.
            </p>
            
            <div className="flex space-x-12">
              <div>
                <p className="text-3xl font-serif text-dom-gold mb-2">01</p>
                <p className="text-xs uppercase tracking-widest text-dom-white">Essência</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-dom-gold mb-2">02</p>
                <p className="text-xs uppercase tracking-widest text-dom-white">Precisão</p>
              </div>
              <div>
                <p className="text-3xl font-serif text-dom-gold mb-2">03</p>
                <p className="text-xs uppercase tracking-widest text-dom-white">Exclusividade</p>
              </div>
            </div>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.5, delay: 0.3, ease: "easeOut" }}
            className="relative w-full aspect-[3/4] md:aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <Image 
              src="https://picsum.photos/seed/tailor/800/1000" 
              alt="Artesanato e alfaiataria"
              fill
              className="object-cover"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 border border-dom-white/10 m-4 pointer-events-none"></div>
          </motion.div>
        </div>

        {/* New Section with 3D Element */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.5 }}
            className="h-[400px] w-full relative order-2 md:order-1"
          >
            <Canvas camera={{ position: [0, 0, 4], fov: 45 }}>
              <ambientLight intensity={0.5} />
              <directionalLight position={[10, 10, 5]} intensity={1} />
              <Subtle3DElement />
              <Environment preset="studio" />
            </Canvas>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
            className="order-1 md:order-2"
          >
            <h2 className="text-3xl md:text-4xl font-serif text-dom-white mb-6">O Fio Condutor</h2>
            <div className="w-8 h-[1px] bg-dom-gold mb-6"></div>
            <p className="text-dom-gray text-sm md:text-base font-light leading-relaxed mb-6">
              O processo de fabricação na DOM é uma dança meticulosa entre a escolha da matéria-prima e a execução impecável. Nossos ateliês são santuários onde o tempo desacelera para dar lugar à atenção aos mínimos detalhes.
            </p>
            <p className="text-dom-gray text-sm md:text-base font-light leading-relaxed">
              Cada costura é pensada não apenas para unir tecidos, mas para esculpir a silhueta masculina com maestria. É a materialização do luxo silencioso, feito para ser sentido por quem veste e admirado por quem vê.
            </p>
          </motion.div>
        </div>
      </div>
    </main>
  );
}
