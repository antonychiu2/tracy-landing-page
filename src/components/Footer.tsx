import { motion } from 'framer-motion';
import { staggerContainer, staggerItem } from '../utils/animations';

export function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="grid md:grid-cols-4 gap-12 mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem}>
            <h4 className="font-bold text-white mb-4">AI Tools</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">Cursor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">ChatGPT</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Claude</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GitHub Copilot</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Gemini</a></li>
            </ul>
          </motion.div>
          <motion.div variants={staggerItem}>
            <h4 className="font-bold text-white mb-4">Version Control</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GitLab</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Bitbucket</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Azure DevOps</a></li>
            </ul>
          </motion.div>
          <motion.div variants={staggerItem}>
            <h4 className="font-bold text-white mb-4">IDEs</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="hover:text-white transition-colors">VS Code</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Cursor</a></li>
              <li><a href="#" className="hover:text-white transition-colors">JetBrains</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Vim</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Emacs</a></li>
            </ul>
          </motion.div>
          <motion.div variants={staggerItem}>
            <h4 className="font-bold text-white mb-4">Contact</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="mailto:hello@tracy.dev" className="hover:text-white transition-colors">hello@tracy.dev</a></li>
              <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-white transition-colors">GitHub</a></li>
              <li><a href="#" className="hover:text-white transition-colors">X (Twitter)</a></li>
            </ul>
          </motion.div>
        </motion.div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 bg-blue-600 rounded" />
              <span className="font-bold text-white">Tracy</span>
            </div>
            <p className="text-gray-500">&copy; 2024 Tracy. All rights reserved.</p>
            <div className="flex gap-6">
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
