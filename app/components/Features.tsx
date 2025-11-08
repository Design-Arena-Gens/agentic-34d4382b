'use client';

import { motion } from 'framer-motion';

const features = [
  {
    icon: '🧠',
    title: 'Automated Product Understanding',
    description: 'Uses advanced AI to extract and analyze your website, deriving key features, value propositions, and target audience automatically.',
    tech: 'Firecrawl + AI Analysis'
  },
  {
    icon: '🎯',
    title: 'TikTok-Native Hooks',
    description: 'Generates authentic, platform-native hooks using Gen Z language patterns. No corporate jargon, just hooks that actually convert.',
    tech: 'Pattern Recognition Engine'
  },
  {
    icon: '⚡',
    title: '20 Hook Archetypes',
    description: '100 variations across 20 proven hook types: listicle, how-to, desire, pain, curiosity, shock, FOMO, controversial, and more.',
    tech: 'Multi-Strategy Generation'
  },
  {
    icon: '🔄',
    title: 'Real-Time Collaboration',
    description: 'Shared board experience with live cursors. Multiple users can browse, iterate, and regenerate specific hook types together.',
    tech: 'Convex Presence System'
  },
  {
    icon: '🎬',
    title: 'Video Analysis Mode',
    description: 'Optional: Supply a viral video URL to align your hooks with proven patterns while staying on-brand.',
    tech: 'Video + App Workflow'
  },
  {
    icon: '🛡️',
    title: 'Resilient Pipeline',
    description: 'Tracks pipeline status with controlled fallbacks. Errors trigger graceful degradation instead of breaking the experience.',
    tech: 'Orchestration Layer'
  }
];

export default function Features() {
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
            <span className="text-gradient">Core Features</span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Built for founders, marketers, and creators who need platform-native content at scale
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="hologram p-8 rounded-xl glow-border scanline group"
            >
              <div className="text-6xl mb-6 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-bold mb-4 text-cyber-blue">
                {feature.title}
              </h3>
              <p className="text-gray-300 mb-4 leading-relaxed">
                {feature.description}
              </p>
              <div className="inline-block px-4 py-2 bg-cyber-darker border border-cyber-purple rounded-full text-sm text-cyber-purple font-mono">
                {feature.tech}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
