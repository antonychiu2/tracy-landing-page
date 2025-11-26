import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { fadeInUp, slideInLeft, slideInRight, staggerContainer, staggerItem } from '../utils/animations';

export function ProblemSections() {
  const { scrollYProgress } = useScroll();
  const y1 = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <div className="space-y-24 py-24 px-4 bg-white">
      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div
              className="text-sm font-bold text-blue-600 mb-4 tracking-wide"
              variants={staggerItem}
            >
              STOP GUESSING IN CODE REVIEW
            </motion.div>
            <motion.p
              className="text-lg text-gray-600 mb-6 leading-relaxed"
              variants={staggerItem}
            >
              Stop wondering which parts of your code are AI-generated. Tracy shows exactly what code came from AI and which prompts created it. Review with confidence, not confusion.
            </motion.p>
            <motion.ul className="space-y-3 text-gray-700" variants={staggerContainer}>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>See AI percentage in each PR at a glance</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Line-by-line attribution with model info</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Click any line for instant AI explanation</span>
              </motion.li>
            </motion.ul>
          </motion.div>
          <motion.div
            className="space-y-4"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
            style={{ y: y1 }}
          >
            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
              <div className="flex items-start gap-3 p-4 border-b border-gray-800">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">😊</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-white">tracy-ai-code-analyzer</span>
                    <span className="px-2 py-0.5 bg-blue-600 rounded text-xs text-white font-medium">bot</span>
                    <span className="text-xs text-gray-500">commented last week</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-white text-sm">AI code analysis is ready.</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="font-semibold">Analysis Summary:</span>
                  </div>
                  <ul className="space-y-2 text-gray-300 text-sm pl-6">
                    <li>Total lines added: <span className="text-white font-medium">63</span></li>
                    <li>AI-generated lines: <span className="text-blue-400 font-medium">21</span></li>
                    <li>AI percentage: <span className="text-blue-400 font-medium">33%</span></li>
                  </ul>
                </div>

                <a href="#" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                  View results in Tracy
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            className="order-2 md:order-1"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInLeft}
            style={{ y: y2 }}
          >
            <img src="/image copy.png" alt="Autoresponse timeline" className="w-full rounded-lg shadow-lg" />
          </motion.div>
          <motion.div
            className="order-1 md:order-2"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div
              className="text-sm font-bold text-blue-600 mb-4 tracking-wide"
              variants={staggerItem}
            >
              UNDERSTAND WHY CODE EXISTS
            </motion.div>
            <motion.p
              className="text-lg text-gray-600 mb-6 leading-relaxed"
              variants={staggerItem}
            >
              Click any AI-generated line to see the original prompt and get an instant explanation. Tracy captures the full context of how code came to be. It's like Git Blame, but for AI.
            </motion.p>
            <motion.ul className="space-y-3 text-gray-700" variants={staggerContainer}>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>View original prompts that created code</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Get instant explanations from the AI</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Understand AI reasoning and decisions</span>
              </motion.li>
            </motion.ul>
          </motion.div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={staggerContainer}
          >
            <motion.div
              className="text-sm font-bold text-blue-600 mb-4 tracking-wide"
              variants={staggerItem}
            >
              MASTER YOUR AI CODING
            </motion.div>
            <motion.p
              className="text-lg text-gray-600 mb-6 leading-relaxed"
              variants={staggerItem}
            >
              See which prompts work best across your team. Tracy tracks prompt effectiveness, helping you identify patterns that lead to high-quality code. Learn from your team's best practices.
            </motion.p>
            <motion.ul className="space-y-3 text-gray-700" variants={staggerContainer}>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Track which prompts generate the best code</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Learn from your team's top performers</span>
              </motion.li>
              <motion.li className="flex gap-3" variants={staggerItem}>
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Improve AI output quality over time</span>
              </motion.li>
            </motion.ul>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={slideInRight}
            style={{ y: y1 }}
          >
            <img src="/image copy copy copy.png" alt="Top Performing Prompts" className="w-full rounded-lg shadow-lg" />
          </motion.div>
        </div>
      </section>
    </div>
  );
}
