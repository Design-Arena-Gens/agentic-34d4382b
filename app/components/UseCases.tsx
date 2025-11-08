'use client';

import { motion } from 'framer-motion';

const useCases = [
  {
    icon: '🚀',
    title: 'SaaS Founders',
    description: 'Generate TikTok concepts that sound native to the platform without spending hours on content strategy.',
    gradient: 'from-cyber-blue to-blue-600'
  },
  {
    icon: '🎨',
    title: 'Agencies & Creators',
    description: 'Produce on-brand hooks for multiple clients in a consistent, repeatable way. Scale your content production.',
    gradient: 'from-cyber-purple to-purple-600'
  },
  {
    icon: '📈',
    title: 'Growth Teams',
    description: 'Rapidly test angles, value props, and narratives without manually crafting every hook. Experiment at scale.',
    gradient: 'from-cyber-pink to-pink-600'
  },
  {
    icon: '🏢',
    title: 'Marketing Teams',
    description: 'Bridge the gap between corporate messaging and Gen Z language. Create authentic content that converts.',
    gradient: 'from-cyan-400 to-blue-500'
  }
];

export default function UseCases() {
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
            <span className="text-gradient">Who It's For</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Built for teams that need authentic, platform-native content at scale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {useCases.map((useCase, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ scale: 1.03 }}
              className="relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-10 group-hover:opacity-20 transition-opacity duration-300 rounded-xl blur-xl"
                style={{ backgroundImage: `linear-gradient(to bottom right, var(--tw-gradient-stops))` }}
              />
              <div className="relative hologram p-10 rounded-xl glow-border">
                <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                  {useCase.icon}
                </div>
                <h3 className="text-3xl font-bold mb-4 text-cyber-blue">
                  {useCase.title}
                </h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {useCase.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Benefits */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {[
            { label: 'No Prompt Engineering', value: 'Zero Setup' },
            { label: 'Platform Native', value: '100% TikTok' },
            { label: 'Team Collaboration', value: 'Real-Time' }
          ].map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="hologram p-6 rounded-lg text-center"
            >
              <div className="text-2xl font-bold text-gradient mb-2">
                {benefit.value}
              </div>
              <div className="text-gray-400">{benefit.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
