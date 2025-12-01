import { motion } from 'framer-motion';
import { Layers, MessageSquare, BarChart3, Zap } from 'lucide-react';
import { fadeInUp, scaleIn, staggerContainer, staggerItem } from '../utils/animations';

export function Features() {
  const features = [
    {
      icon: Layers,
      title: 'Line-level attribution',
      description: 'See which model generated each line—GPT-4, Claude, Gemini. Know exactly what\'s AI and what\'s human.',
    },
    {
      icon: MessageSquare,
      title: 'Original prompt context',
      description: 'Every AI-generated segment includes the prompt that created it. Full transparency into how code came to be.',
    },
    {
      icon: BarChart3,
      title: 'PR-level analytics',
      description: 'See AI percentage and model breakdown for every pull request. Make informed review decisions instantly.',
    },
    {
      icon: Zap,
      title: 'Works with your tools',
      description: 'Supports Cursor IDE and VS Code with GitHub Copilot. More integrations coming soon.',
    },
  ];

  return (
    <section id="features" className="py-24 px-4 md:px-12 lg:px-20 xl:px-[100px] bg-white">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            variants={fadeInUp}
          >
            WHAT YOU GET
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600 max-w-4xl mx-auto"
            variants={fadeInUp}
          >
            Tracy gives you full visibility into your AI-powered workflow: where AI helped, how it contributed, and why code was generated the way it was. See model attribution, prompt origins, and developer involvement at a glance — all directly inside the tools you already use.
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
