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
            className="text-lg text-gray-600"
            variants={fadeInUp}
          >
            A clear, trustworthy view of how AI shapes your code — so you can code faster, review smarter, and improve continuously.
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={idx}
                className="bg-white rounded-lg border border-gray-200 p-8 transition-all duration-200"
                variants={scaleIn}
                whileHover={{ y: -5, shadow: "0 10px 30px rgba(0,0,0,0.1)" }}
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg flex-shrink-0">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
