import { motion, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { staggerContainer, staggerItem } from '../utils/animations';

export function ProblemSections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeSection, setActiveSection] = useState(0);

  const section1Ref = useRef<HTMLDivElement>(null);
  const section2Ref = useRef<HTMLDivElement>(null);
  const section3Ref = useRef<HTMLDivElement>(null);
  const section4Ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress: scrollYProgress1 } = useScroll({
    target: section1Ref,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: scrollYProgress2 } = useScroll({
    target: section2Ref,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: scrollYProgress3 } = useScroll({
    target: section3Ref,
    offset: ["start end", "end start"]
  });

  const { scrollYProgress: scrollYProgress4 } = useScroll({
    target: section4Ref,
    offset: ["start end", "end start"]
  });

  const scale1 = useTransform(scrollYProgress1, [0, 0.5, 1], [0.8, 1, 0.95]);
  const opacity1 = useTransform(scrollYProgress1, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);
  const y1 = useTransform(scrollYProgress1, [0, 0.5, 1], [100, 0, -50]);

  const scale2 = useTransform(scrollYProgress2, [0, 0.5, 1], [0.8, 1, 0.95]);
  const opacity2 = useTransform(scrollYProgress2, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);
  const y2 = useTransform(scrollYProgress2, [0, 0.5, 1], [100, 0, -50]);

  const scale3 = useTransform(scrollYProgress3, [0, 0.5, 1], [0.8, 1, 0.95]);
  const opacity3 = useTransform(scrollYProgress3, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);
  const y3 = useTransform(scrollYProgress3, [0, 0.5, 1], [100, 0, -50]);

  const scale4 = useTransform(scrollYProgress4, [0, 0.5, 1], [0.8, 1, 0.95]);
  const opacity4 = useTransform(scrollYProgress4, [0, 0.3, 0.7, 1], [0, 1, 1, 0.3]);
  const y4 = useTransform(scrollYProgress4, [0, 0.5, 1], [100, 0, -50]);

  useEffect(() => {
    const handleScroll = () => {
      const sections = [section1Ref, section2Ref, section3Ref, section4Ref];
      const scrollPosition = window.scrollY + window.innerHeight / 2;

      sections.forEach((ref, index) => {
        if (ref.current) {
          const { offsetTop, offsetHeight } = ref.current;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(index);
          }
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="relative bg-gradient-to-b from-white via-gray-50 to-white">
      <section ref={section1Ref} className="min-h-screen flex items-center justify-center px-4 md:px-12 lg:px-20 xl:px-[100px] py-24">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              className="lg:pr-12"
            >
              <motion.div
                className="inline-block px-4 py-2 bg-blue-100 rounded-full text-sm font-bold text-blue-600 mb-6 tracking-wide"
                variants={staggerItem}
              >
                MASTER YOUR AI CODING
              </motion.div>
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                variants={staggerItem}
                id="learn-section"
              >
                Learn from real interactions. Improve every prompt
              </motion.h2>
              <motion.p
                className="text-xl text-gray-600 mb-8 leading-relaxed"
                variants={staggerItem}
              >
                Tracy analyzes how you and your team use AI, identifying which prompts produce the best results and where your workflow can be streamlined.
                Get smarter with every interaction.
              </motion.p>
              <motion.ul className="space-y-4 text-gray-700" variants={staggerContainer}>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">See which prompts consistently generate high-quality code</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Learn from your team's best practices and top performers</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Understand how to write better prompts next time</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Improve AI output quality continuously</span>
                </motion.li>
              </motion.ul>
            </motion.div>
            <motion.div
              className="relative"
              style={{ scale: scale1, opacity: opacity1, y: y1 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative w-full rounded-2xl shadow-2xl bg-gray-900 p-8 border border-gray-800">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-8 rounded-full bg-teal-500/20 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="text-teal-400" size={20} />
                  </div>
                  <h3 className="text-xl font-semibold text-white">Improve Your Next Session</h3>
                </div>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-teal-400 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      Add the TypeScript Definitions MCP
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-teal-400 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      Create a rule to handle error boundaries
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-teal-400 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      Use structured prompts when refactoring
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={section2Ref} className="min-h-screen flex items-center justify-center px-4 md:px-12 lg:px-20 xl:px-[100px] py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative order-2 lg:order-1"
              style={{ scale: scale2, opacity: opacity2, y: y2 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-3xl opacity-20 blur-2xl"></div>
              <img src="/image copy copy copy copy copy copy copy copy copy copy copy copy copy copy.png" alt="AI-Generated code block showing original prompt and reasoning" className="relative w-full rounded-2xl shadow-2xl" />
            </motion.div>
            <motion.div
              className="order-1 lg:order-2 lg:pl-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.div
                className="inline-block px-4 py-2 bg-blue-100 rounded-full text-sm font-bold text-blue-600 mb-6 tracking-wide"
                variants={staggerItem}
              >
                UNDERSTAND WHY CODE EXISTS
              </motion.div>
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                variants={staggerItem}
              >
                Git Blame for the AI Era
              </motion.h2>
              <motion.p
                className="text-xl text-gray-600 mb-8 leading-relaxed"
                variants={staggerItem}
              >
                Every AI-generated line has a story. Tracy shows you the exact prompt, reasoning, and chain of thought that produced any piece of code, all in one click.
              </motion.p>
              <motion.ul className="space-y-4 text-gray-700" variants={staggerContainer}>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">View the original prompts behind each line</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Get instant explanations of the AI's rationale</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Understand decisions, alternatives, and context</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Simply, continue the conversation that led to the code generated earlier</span>
                </motion.li>
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={section3Ref} className="min-h-screen flex items-center justify-center px-4 md:px-12 lg:px-20 xl:px-[100px] py-24">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
              className="lg:pr-12"
            >
              <motion.div
                className="inline-block px-4 py-2 bg-blue-100 rounded-full text-sm font-bold text-blue-600 mb-6 tracking-wide"
                variants={staggerItem}
              >
                SPEED UP CODE REVIEW
              </motion.div>
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                variants={staggerItem}
              >
                Skip the AI Slop, Review with Confidence
              </motion.h2>
              <motion.p
                className="text-xl text-gray-600 mb-8 leading-relaxed"
                variants={staggerItem}
              >
                Stop guessing which parts of the PR were written by AI and where developers actually invested attention. Tracy makes the invisible visible.
              </motion.p>
              <motion.ul className="space-y-4 text-gray-700" variants={staggerContainer}>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">See the AI percentage in every PR at a glance</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Line-by-line attribution with model and source info</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Understand where developers intervened manually</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Click any line for an instant AI explanation</span>
                </motion.li>
              </motion.ul>
            </motion.div>
            <motion.div
              className="relative"
              style={{ scale: scale3, opacity: opacity3, y: y3 }}
            >
              <div className="bg-gray-900 rounded-2xl border border-gray-800 overflow-hidden shadow-2xl">
                <div className="flex items-start gap-3 p-6 border-b border-gray-800">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                    <span className="text-2xl">😊</span>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-base font-semibold text-white">tracy-ai-code-analyzer</span>
                      <span className="px-2 py-1 bg-blue-600 rounded text-xs text-white font-medium">bot</span>
                      <span className="text-sm text-gray-500">commented last week</span>
                    </div>
                  </div>
                </div>

                <div className="p-6 space-y-5">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="text-green-500 flex-shrink-0" size={24} />
                    <span className="text-white text-base font-medium">AI code analysis is ready.</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 text-gray-400 text-base mb-4">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <span className="font-semibold">Analysis Summary:</span>
                    </div>
                    <ul className="space-y-3 text-gray-300 text-base pl-7">
                      <li>Total lines added: <span className="text-white font-semibold">63</span></li>
                      <li>AI-generated lines: <span className="text-blue-400 font-semibold">21</span></li>
                      <li>AI percentage: <span className="text-blue-400 font-semibold text-lg">33%</span></li>
                    </ul>
                  </div>

                  <a href="#" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-base font-medium transition-colors">
                    View results in Mobb
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      <section ref={section4Ref} className="min-h-screen flex items-center justify-center px-4 md:px-12 lg:px-20 xl:px-[100px] py-24 bg-gradient-to-b from-blue-50 to-white">
        <div className="max-w-7xl mx-auto w-full">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              className="relative order-2 lg:order-1"
              style={{ scale: scale4, opacity: opacity4, y: y4 }}
            >
              <div className="absolute -inset-4 bg-gradient-to-r from-blue-500 to-purple-500 rounded-3xl opacity-20 blur-2xl"></div>
              <div className="relative w-full rounded-2xl shadow-2xl bg-gray-900 p-8 border border-gray-800">
                <div className="flex items-center gap-3 mb-8">
                  <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-blue-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold text-white">Team AI Analytics</h3>
                </div>

                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      <span className="text-white font-semibold">42% velocity increase</span> with AI coding tools
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      <span className="text-white font-semibold">89% code quality</span> maintained across AI-generated code
                    </p>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-2 h-2 rounded-full bg-blue-400 mt-2 flex-shrink-0"></div>
                    <p className="text-gray-300 leading-relaxed">
                      <span className="text-white font-semibold">Claude Sonnet</span> performs best for complex refactoring
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
            <motion.div
              className="order-1 lg:order-2 lg:pl-12"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={staggerContainer}
            >
              <motion.div
                className="inline-block px-4 py-2 bg-blue-100 rounded-full text-sm font-bold text-blue-600 mb-6 tracking-wide"
                variants={staggerItem}
              >
                PROVE THE VALUE OF AI CODING
              </motion.div>
              <motion.h2
                className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight"
                variants={staggerItem}
              >
                ROI FOR THE AI ERA
              </motion.h2>
              <motion.p
                className="text-xl text-gray-600 mb-8 leading-relaxed"
                variants={staggerItem}
              >
                Tracy's dashboard gives engineering and security leaders the visibility they need to drive AI coding adoption responsibly, with clear metrics and quality insights.
              </motion.p>
              <motion.ul className="space-y-4 text-gray-700" variants={staggerContainer}>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Quantify AI's impact on velocity</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Measure quality alongside speed</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Make data-driven tool decisions</span>
                </motion.li>
                <motion.li className="flex gap-4" variants={staggerItem}>
                  <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-100 flex items-center justify-center mt-1">
                    <CheckCircle2 className="text-blue-600" size={16} />
                  </div>
                  <span className="text-lg">Build confidence with stakeholders</span>
                </motion.li>
              </motion.ul>
            </motion.div>
          </div>
        </div>
      </section>

      <div className="fixed right-8 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
        {[0, 1, 2, 3].map((index) => (
          <button
            key={index}
            onClick={() => {
              const refs = [section1Ref, section2Ref, section3Ref, section4Ref];
              refs[index].current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              activeSection === index
                ? 'bg-blue-600 scale-125'
                : 'bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
