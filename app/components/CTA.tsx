'use client';

import { motion } from 'framer-motion';

export default function CTA() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative hologram p-16 rounded-2xl glow-border text-center overflow-hidden"
        >
          {/* Animated Background */}
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              className="absolute w-full h-full"
              animate={{
                background: [
                  'radial-gradient(circle at 20% 50%, rgba(0, 240, 255, 0.1) 0%, transparent 50%)',
                  'radial-gradient(circle at 80% 50%, rgba(180, 0, 255, 0.1) 0%, transparent 50%)',
                  'radial-gradient(circle at 20% 50%, rgba(0, 240, 255, 0.1) 0%, transparent 50%)',
                ]
              }}
              transition={{ duration: 5, repeat: Infinity }}
            />
          </div>

          <div className="relative z-10">
            <motion.h2
              className="text-5xl md:text-6xl font-bold mb-6 text-gradient"
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              Ready to Go Viral?
            </motion.h2>

            <p className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
              Transform your product into 100 TikTok-native hooks in under 5 minutes.
              No prompt engineering. No corporate jargon. Just hooks that convert.
            </p>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <motion.button
                className="group relative px-10 py-5 bg-gradient-to-r from-cyber-blue to-cyber-purple rounded-lg font-bold text-xl overflow-hidden"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="relative z-10">Start Generating Hooks</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-cyber-purple to-cyber-pink"
                  initial={{ x: '100%' }}
                  whileHover={{ x: 0 }}
                  transition={{ duration: 0.3 }}
                />
              </motion.button>

              <motion.button
                className="px-10 py-5 hologram rounded-lg font-bold text-xl glow-border"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Book a Demo
              </motion.button>
            </div>

            {/* Trust Indicators */}
            <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-8 border-t border-cyber-blue border-opacity-30">
              <div>
                <div className="text-3xl font-bold text-cyber-blue mb-2">100</div>
                <div className="text-sm text-gray-400">Hooks Per Run</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyber-purple mb-2">&lt;5min</div>
                <div className="text-sm text-gray-400">Generation Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-cyber-pink mb-2">20+</div>
                <div className="text-sm text-gray-400">Hook Types</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
