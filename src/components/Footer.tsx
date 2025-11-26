import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, MessageSquare } from 'lucide-react';
import { staggerContainer, staggerItem } from '../utils/animations';

export function Footer() {
  const contactCards = [
    {
      icon: MessageSquare,
      label: 'Contact us',
      href: '#'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: '#'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: '#'
    },
    {
      icon: Mail,
      label: 'connect@mobb.ai',
      href: 'mailto:connect@mobb.ai'
    }
  ];

  return (
    <footer className="bg-black text-white py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={idx}
                href={card.href}
                className="group relative flex flex-col items-center justify-center p-12 rounded-2xl border border-gray-700 hover:border-gray-500 transition-all duration-300 bg-gradient-to-b from-gray-900/50 to-black/50 backdrop-blur-sm"
                variants={staggerItem}
                whileHover={{ y: -5 }}
              >
                <Icon className="w-16 h-16 mb-6 text-white group-hover:scale-110 transition-transform" />
                <span className="text-base font-medium">{card.label}</span>
              </motion.a>
            );
          })}
        </motion.div>

        <div className="border-t border-gray-800 pt-12">
          <motion.div
            className="grid md:grid-cols-4 gap-12 mb-12"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            variants={staggerContainer}
          >
            <motion.div variants={staggerItem}>
              <h4 className="font-bold text-white mb-4">AI Tools</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">Cursor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">ChatGPT</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Claude</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub Copilot</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Gemini</a></li>
              </ul>
            </motion.div>
            <motion.div variants={staggerItem}>
              <h4 className="font-bold text-white mb-4">Version Control</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitLab</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Bitbucket</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Azure DevOps</a></li>
              </ul>
            </motion.div>
            <motion.div variants={staggerItem}>
              <h4 className="font-bold text-white mb-4">IDEs</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="#" className="hover:text-white transition-colors">VS Code</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Cursor</a></li>
                <li><a href="#" className="hover:text-white transition-colors">JetBrains</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Vim</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Emacs</a></li>
              </ul>
            </motion.div>
            <motion.div variants={staggerItem}>
              <h4 className="font-bold text-white mb-4">Contact</h4>
              <ul className="space-y-3 text-sm text-gray-400">
                <li><a href="mailto:hello@tracy.dev" className="hover:text-white transition-colors">hello@tracy.dev</a></li>
                <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
                <li><a href="#" className="hover:text-white transition-colors">X (Twitter)</a></li>
              </ul>
            </motion.div>
          </motion.div>

          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm pt-8 border-t border-gray-800">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded" />
              <span className="font-bold text-white">Tracy</span>
            </div>
            <p className="text-gray-500">&copy; 2024 Tracy. All rights reserved.</p>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-white transition-colors">Privacy</a>
              <a href="#" className="hover:text-white transition-colors">Terms</a>
              <a href="#" className="hover:text-white transition-colors">Security</a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
