import { motion } from 'framer-motion';
import { Code2, GitBranch, Eye, Lightbulb } from 'lucide-react';
import { fadeInUp, scaleIn, staggerContainer, staggerItem } from '../utils/animations';

export function HowItWorks() {
  const steps = [
    {
      number: 1,
      icon: Code2,
      title: 'Code with AI',
      description: 'Use Cursor or VS Code with your favorite AI coding assistant (GitHub Copilot, Claude, etc.)',
    },
    {
      number: 2,
      icon: Lightbulb,
      title: 'Tracy captures attribution',
      description: 'Tracy automatically records which lines were AI-generated, what prompt created them, and which model wrote them',
    },
    {
      number: 3,
      icon: GitBranch,
      title: 'Create a pull request',
      description: 'Push your code to GitHub as usual. Tracy integrates seamlessly with your PR workflow',
    },
    {
      number: 4,
      icon: Eye,
      title: 'Review with clarity',
      description: 'See AI percentage, model breakdown, and original prompts. Click any AI-generated line for instant explanation',
    },
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 md:px-12 lg:px-20 xl:px-[100px] bg-gray-50">
      <div className="max-w-7xl mx-auto">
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
            HOW IT WORKS
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            variants={fadeInUp}
          >
            Tracy integrates just as it's part of your workflow—no changes needed
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          variants={staggerContainer}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={scaleIn}
                whileHover={{ y: -8, transition: { duration: 0.3 } }}
                className="relative"
              >
                <div className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-xl transition-shadow duration-300 h-full border border-gray-100">
                  <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center">
                    <span className="text-blue-600 font-bold text-sm">{step.number}</span>
                  </div>

                  <div className="mb-6">
                    <div className="w-14 h-14 bg-blue-600 rounded-xl flex items-center justify-center">
                      <Icon className="text-white" size={28} strokeWidth={2} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {step.title}
                  </h3>

                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>

        <motion.div
          className="mt-24 bg-white rounded-2xl p-12 shadow-sm border border-gray-100"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h3
            className="text-3xl font-bold text-gray-900 mb-4 text-center"
            variants={fadeInUp}
          >
            BUILT FOR FAST-MOVING TEAMS
          </motion.h3>
          <motion.p
            className="text-lg text-gray-600 leading-relaxed mb-8 text-center max-w-3xl mx-auto"
            variants={fadeInUp}
          >
            Tracy is designed for lean developer teams shipping with AI. Get complete visibility without enterprise complexity.
          </motion.p>
          <motion.div
            className="grid md:grid-cols-3 gap-8 mt-10"
            variants={staggerContainer}
          >
            <motion.div variants={staggerItem} className="text-center">
              <div className="text-sm font-bold text-blue-600 mb-2 tracking-wide">LIGHTWEIGHT</div>
              <p className="text-gray-600 text-sm">Minimal overhead, maximum clarity. Works seamlessly with your existing workflow.</p>
            </motion.div>
            <motion.div variants={staggerItem} className="text-center">
              <div className="text-sm font-bold text-blue-600 mb-2 tracking-wide">ACTIONABLE</div>
              <p className="text-gray-600 text-sm">Every metric helps you make better code review decisions faster.</p>
            </motion.div>
            <motion.div variants={staggerItem} className="text-center">
              <div className="text-sm font-bold text-blue-600 mb-2 tracking-wide">DEVELOPER-FIRST</div>
              <p className="text-gray-600 text-sm">Built by developers for developers. We understand your workflow.</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
