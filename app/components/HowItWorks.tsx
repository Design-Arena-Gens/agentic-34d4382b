'use client';

import { motion } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Input Your Website',
    description: 'Provide your app URL and optionally add a viral video reference, product description, and target audience.',
    status: 'started'
  },
  {
    number: '02',
    title: 'AI Scrapes & Analyzes',
    description: 'Advanced AI extracts your site content, identifies key features, value props, tone of voice, and target audience.',
    status: 'scraping_site → analyzing_site'
  },
  {
    number: '03',
    title: 'Generate 100 Hooks',
    description: 'Creates 20 hook types × 5 variants each, all in authentic TikTok-native language with strong pattern interrupts.',
    status: 'generating_variants'
  },
  {
    number: '04',
    title: 'Iterate & Collaborate',
    description: 'Browse your hooks, regenerate specific types, and collaborate with your team in real-time with live cursors.',
    status: 'ready'
  }
];

export default function HowItWorks() {
  return (
    <section className="relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">How It Works</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From website to viral hooks in four automated steps
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-cyber-blue via-cyber-purple to-cyber-pink opacity-30 hidden lg:block" />

          <div className="space-y-24">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className={`flex flex-col lg:flex-row items-center gap-12 ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className="flex-1">
                  <motion.div
                    className="hologram p-8 rounded-xl glow-border"
                    whileHover={{ scale: 1.02 }}
                  >
                    <div className="text-6xl font-bold text-gradient mb-4 font-mono">
                      {step.number}
                    </div>
                    <h3 className="text-3xl font-bold mb-4 text-cyber-blue">
                      {step.title}
                    </h3>
                    <p className="text-gray-300 text-lg leading-relaxed mb-6">
                      {step.description}
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-cyber-blue animate-pulse" />
                      <span className="text-sm font-mono text-cyber-purple">
                        {step.status}
                      </span>
                    </div>
                  </motion.div>
                </div>

                {/* Number Circle */}
                <div className="relative flex-shrink-0 hidden lg:block">
                  <motion.div
                    className="w-24 h-24 rounded-full hologram glow-border flex items-center justify-center"
                    animate={{
                      boxShadow: [
                        '0 0 20px rgba(0, 240, 255, 0.5)',
                        '0 0 40px rgba(0, 240, 255, 0.8)',
                        '0 0 20px rgba(0, 240, 255, 0.5)',
                      ]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="text-2xl">🔮</span>
                  </motion.div>
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
