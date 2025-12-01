import { motion } from 'framer-motion';
import { Code2, GitBranch, Eye, Lightbulb, Feather, Zap, Users } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { useIsSafari } from '../hooks/useBrowserDetection';

export function HowItWorks() {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);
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
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.3 }}
          variants={variants.staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl font-bold text-gray-900 mb-4"
            variants={variants.fadeInUp}
          >
            HOW IT WORKS
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            variants={variants.fadeInUp}
          >
            Tracy integrates just as it's part of your workflow—no changes needed
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-4 gap-6"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.2 }}
          variants={variants.staggerContainer}
        >
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={idx}
                variants={variants.scaleIn}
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
          className="relative mt-24 rounded-3xl p-16 md:p-20 overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)'
          }}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.3 }}
          variants={variants.staggerContainer}
        >
          {/* Animated background grid */}
          <div className="absolute inset-0 opacity-10">
            <div className="absolute inset-0" style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px'
            }} />
          </div>

          {/* Floating gradient orbs */}
          {!isSafari && (
            <>
              <motion.div
                className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #00d4ff 0%, transparent 70%)' }}
                animate={{
                  y: [0, -30, 0],
                  x: [0, 20, 0],
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute bottom-0 left-0 w-96 h-96 rounded-full opacity-20 blur-3xl"
                style={{ background: 'radial-gradient(circle, #ff6b6b 0%, transparent 70%)' }}
                animate={{
                  y: [0, 30, 0],
                  x: [0, -20, 0],
                }}
                transition={{
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
            </>
          )}

          <div className="relative z-10">
            <motion.h3
              className="text-4xl md:text-6xl font-bold mb-6 text-center leading-tight bg-gradient-to-r from-purple-400 via-blue-400 to-purple-400 bg-clip-text text-transparent"
              variants={variants.fadeInUp}
              style={{
                textShadow: '0 0 40px rgba(168, 85, 247, 0.3)',
              }}
            >
              Built for Fast Moving Teams
            </motion.h3>
            <motion.p
              className="text-xl md:text-2xl text-gray-300 leading-relaxed mb-16 text-center max-w-4xl mx-auto"
              variants={variants.fadeInUp}
            >
              Tracy is designed for <span className="text-white font-semibold">lean developer teams</span> shipping with AI. Get <span className="text-white font-semibold">complete visibility</span> without enterprise complexity.
            </motion.p>
            <motion.div
              className="grid md:grid-cols-3 gap-8"
              variants={variants.staggerContainer}
            >
              <motion.div
                variants={variants.staggerItem}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                <div className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 ${isSafari ? 'bg-gray-800/80' : 'backdrop-blur-sm'} rounded-2xl p-8 border border-[#6C7AE5]/20 hover:border-[#6C7AE5]/50 transition-all duration-300 h-full`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6C7AE5]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{ background: '#6C7AE5' }}>
                      <Feather className="text-white" size={32} strokeWidth={2} />
                    </div>
                    <div className="text-lg font-bold mb-3 tracking-wide" style={{ color: '#6C7AE5' }}>LIGHTWEIGHT</div>
                    <p className="text-gray-300 text-base leading-relaxed">Minimal overhead, maximum clarity. Works seamlessly with your existing workflow.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={variants.staggerItem}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                <div className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 ${isSafari ? 'bg-gray-800/80' : 'backdrop-blur-sm'} rounded-2xl p-8 border border-[#6C7AE5]/20 hover:border-[#6C7AE5]/50 transition-all duration-300 h-full`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6C7AE5]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{ background: '#6C7AE5' }}>
                      <Zap className="text-white" size={32} strokeWidth={2} />
                    </div>
                    <div className="text-lg font-bold mb-3 tracking-wide" style={{ color: '#6C7AE5' }}>ACTIONABLE</div>
                    <p className="text-gray-300 text-base leading-relaxed">Every metric helps you make better code review decisions faster.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={variants.staggerItem}
                whileHover={{ y: -8, scale: 1.02 }}
                className="relative group"
              >
                <div className={`relative bg-gradient-to-br from-gray-800/50 to-gray-900/50 ${isSafari ? 'bg-gray-800/80' : 'backdrop-blur-sm'} rounded-2xl p-8 border border-[#6C7AE5]/20 hover:border-[#6C7AE5]/50 transition-all duration-300 h-full`}>
                  <div className="absolute inset-0 bg-gradient-to-br from-[#6C7AE5]/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300" style={{ background: '#6C7AE5' }}>
                      <Users className="text-white" size={32} strokeWidth={2} />
                    </div>
                    <div className="text-lg font-bold mb-3 tracking-wide" style={{ color: '#6C7AE5' }}>DEVELOPER-FIRST</div>
                    <p className="text-gray-300 text-base leading-relaxed">Built by developers for developers. We understand your workflow.</p>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
