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
    <section id="how-it-works" className="py-32 px-4 bg-white">
      <div className="max-w-4xl mx-auto">
        <motion.div
          className="text-center mb-24"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-6"
            variants={fadeInUp}
          >
            HOW IT WORKS
          </motion.h2>
          <motion.p
            className="text-xl text-gray-600 max-w-2xl mx-auto"
            variants={fadeInUp}
          >
            Tracy integrates just as it's part of your workflow—no changes needed
          </motion.p>
        </motion.div>

        <div className="space-y-32">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={idx}
                className="relative"
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
              >
                <div className="relative">
                  <div
                    className="absolute -z-10 font-bold text-gray-100 select-none pointer-events-none"
                    style={{
                      fontSize: '140px',
                      lineHeight: '1',
                      top: '-20px',
                      [isEven ? 'left' : 'right']: '-20px',
                    }}
                  >
                    {step.number}
                  </div>

                  <div className={`flex flex-col ${isEven ? 'md:items-start md:text-left' : 'md:items-end md:text-right'} items-center text-center`}>
                    <motion.div
                      className="mb-6"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      <Icon className="text-blue-600" size={40} strokeWidth={1.5} />
                    </motion.div>

                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                      {step.title}
                    </h3>

                    <p className="text-lg text-gray-600 leading-relaxed max-w-xl">
                      {step.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          className="mt-40 text-center"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={staggerContainer}
        >
          <div className="relative inline-block">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-50 to-indigo-50 blur-3xl opacity-50 rounded-full"></div>
            <div className="relative bg-gradient-to-br from-gray-50 to-white px-12 py-16 rounded-2xl border border-gray-100">
              <motion.h3
                className="text-3xl md:text-4xl font-bold text-gray-900 mb-6"
                variants={fadeInUp}
              >
                BUILT FOR FAST-MOVING TEAMS
              </motion.h3>
              <motion.p
                className="text-xl text-gray-600 leading-relaxed mb-10 max-w-2xl mx-auto"
                variants={fadeInUp}
              >
                Tracy is designed for lean developer teams shipping with AI. Get complete visibility without enterprise complexity.
              </motion.p>
              <motion.div
                className="flex flex-wrap justify-center gap-4 max-w-3xl mx-auto"
                variants={staggerContainer}
              >
                <motion.div
                  variants={staggerItem}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-gray-200 shadow-sm"
                >
                  <span className="text-sm font-bold text-blue-600 tracking-wide">LIGHTWEIGHT</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">Minimal overhead</span>
                </motion.div>
                <motion.div
                  variants={staggerItem}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-gray-200 shadow-sm"
                >
                  <span className="text-sm font-bold text-blue-600 tracking-wide">ACTIONABLE</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">Better decisions faster</span>
                </motion.div>
                <motion.div
                  variants={staggerItem}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white rounded-full border border-gray-200 shadow-sm"
                >
                  <span className="text-sm font-bold text-blue-600 tracking-wide">DEVELOPER-FIRST</span>
                  <span className="text-gray-400">•</span>
                  <span className="text-sm text-gray-600">Built by developers</span>
                </motion.div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
