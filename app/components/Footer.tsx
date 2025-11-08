'use client';

import { motion } from 'framer-motion';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-16 px-6 border-t border-cyber-blue border-opacity-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <h3 className="text-3xl font-bold text-gradient mb-4">
              ViralHooks AI
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Transform your product website into 100 high-performing TikTok hook ideas in minutes.
              Built with Convex, TanStack, and AX architecture.
            </p>
            <div className="flex gap-4">
              {['💬', '🐦', '💼', '📧'].map((icon, index) => (
                <motion.button
                  key={index}
                  className="w-12 h-12 hologram rounded-lg flex items-center justify-center glow-border"
                  whileHover={{ scale: 1.1, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-2xl">{icon}</span>
                </motion.button>
              ))}
            </div>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-cyber-blue font-semibold mb-4 text-lg">Product</h4>
            <ul className="space-y-3">
              {['Features', 'How It Works', 'Hook Types', 'Pricing', 'Documentation'].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-gray-400 hover:text-cyber-blue cursor-pointer transition-colors"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-cyber-purple font-semibold mb-4 text-lg">Company</h4>
            <ul className="space-y-3">
              {['About', 'Blog', 'Careers', 'Contact', 'Support'].map((item, index) => (
                <motion.li
                  key={index}
                  whileHover={{ x: 5 }}
                  className="text-gray-400 hover:text-cyber-purple cursor-pointer transition-colors"
                >
                  {item}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-cyber-blue border-opacity-20 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © {currentYear} ViralHooks AI. All rights reserved.
          </p>
          <div className="flex gap-6 text-sm">
            {['Privacy Policy', 'Terms of Service', 'Cookies'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                className="text-gray-500 hover:text-cyber-blue transition-colors"
                whileHover={{ y: -2 }}
              >
                {item}
              </motion.a>
            ))}
          </div>
        </div>

        {/* Tech Stack Badge */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center"
        >
          <div className="inline-block hologram px-6 py-3 rounded-full">
            <span className="text-sm text-gray-400 font-mono">
              Built with{' '}
              <span className="text-cyber-blue">Convex</span>
              {' + '}
              <span className="text-cyber-purple">TanStack</span>
              {' + '}
              <span className="text-cyber-pink">AX Architecture</span>
            </span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
