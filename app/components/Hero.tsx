'use client';

import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20">
      <div className="max-w-7xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <motion.div
            className="inline-block mb-6 px-6 py-2 hologram rounded-full"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-cyber-blue text-sm font-semibold tracking-wider">
              ⚡ NEXT-GEN CONTENT GENERATION
            </span>
          </motion.div>

          <h1 className="text-6xl md:text-8xl font-bold mb-8 leading-tight">
            <span className="block text-gradient animate-glow">
              ViralHooks AI
            </span>
          </h1>

          <p className="text-xl md:text-3xl text-gray-300 mb-12 max-w-4xl mx-auto leading-relaxed">
            Transform your product website into{' '}
            <span className="text-cyber-blue font-bold">100 high-performing</span>{' '}
            TikTok hook ideas in{' '}
            <span className="text-cyber-purple font-bold">minutes</span>
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
            <motion.button
              className="group relative px-8 py-4 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-lg font-semibold text-lg overflow-hidden"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className="relative z-10">Launch Platform</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink"
                initial={{ x: '100%' }}
                whileHover={{ x: 0 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>

            <motion.button
              className="px-8 py-4 hologram rounded-lg font-semibold text-lg glow-border"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              View Demo
            </motion.button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            {[
              { number: '100', label: 'Hooks Generated', suffix: '' },
              { number: '20', label: 'Hook Archetypes', suffix: '' },
              { number: '< 5', label: 'Minutes', suffix: 'min' },
            ].map((stat, index) => (
              <motion.div
                key={index}
                className="hologram p-6 rounded-lg scanline"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <div className="text-4xl font-bold text-gradient mb-2">
                  {stat.number}
                  {stat.suffix && <span className="text-2xl">{stat.suffix}</span>}
                </div>
                <div className="text-gray-400">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="w-6 h-10 border-2 border-cyber-blue rounded-full flex justify-center">
          <motion.div
            className="w-1 h-2 bg-cyber-blue rounded-full mt-2"
            animate={{ y: [0, 20, 0], opacity: [1, 0, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          />
        </div>
      </motion.div>
    </section>
  );
}
