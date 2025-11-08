'use client';

import { motion } from 'framer-motion';

const hookTypes = [
  { name: 'listicle', emoji: '📋', color: 'text-cyber-blue' },
  { name: 'how_to', emoji: '🎯', color: 'text-cyber-purple' },
  { name: 'desire', emoji: '💎', color: 'text-cyber-pink' },
  { name: 'pain', emoji: '😤', color: 'text-red-400' },
  { name: 'curiosity', emoji: '🤔', color: 'text-yellow-400' },
  { name: 'shock', emoji: '⚡', color: 'text-cyber-blue' },
  { name: 'fomo', emoji: '⏰', color: 'text-orange-400' },
  { name: 'controversial', emoji: '🔥', color: 'text-red-500' },
  { name: 'story', emoji: '📖', color: 'text-cyan-400' },
  { name: 'data', emoji: '📊', color: 'text-green-400' },
  { name: 'challenge', emoji: '💪', color: 'text-purple-400' },
  { name: 'question', emoji: '❓', color: 'text-blue-400' },
  { name: 'comparison', emoji: '⚖️', color: 'text-gray-400' },
  { name: 'exclusive', emoji: '👑', color: 'text-yellow-300' },
  { name: 'interrupt', emoji: '🛑', color: 'text-red-400' },
  { name: 'teaser', emoji: '👀', color: 'text-cyan-300' },
  { name: 'before_after', emoji: '🔄', color: 'text-green-400' },
  { name: 'mistake', emoji: '⚠️', color: 'text-orange-400' },
  { name: 'authority', emoji: '🎓', color: 'text-blue-300' },
  { name: 'analogy', emoji: '🔗', color: 'text-purple-300' },
];

export default function HookTypes() {
  return (
    <section className="relative py-32 px-6 bg-cyber-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="text-gradient">20 Hook Archetypes</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            5 variations each = 100 ready-to-use hooks
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {hookTypes.map((hook, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              whileHover={{
                scale: 1.1,
                rotate: [0, -5, 5, 0],
                transition: { duration: 0.3 }
              }}
              className="hologram p-6 rounded-lg text-center glow-border cursor-pointer group"
            >
              <div className="text-4xl mb-3 group-hover:scale-125 transition-transform duration-300">
                {hook.emoji}
              </div>
              <div className={`text-sm font-semibold font-mono ${hook.color}`}>
                {hook.name}
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <div className="inline-block hologram px-8 py-6 rounded-xl">
            <p className="text-2xl font-bold text-gradient mb-2">
              100 Total Hooks
            </p>
            <p className="text-gray-400">
              Each archetype generates 5 unique variations
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
