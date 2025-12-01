import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { useIsSafari } from '../hooks/useBrowserDetection';

export function FAQ() {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: 'How does Tracy work without changing my workflow?',
      answer:
        'Tracy runs as an IDE extension that passively captures AI interactions. It doesn\'t interrupt your coding flow or require any special commands. When you commit code, Tracy automatically records which lines came from AI, what prompts generated them, and which models were used.',
    },
    {
      question: 'What AI coding tools does Tracy support?',
      answer:
        'Tracy currently supports Cursor IDE and VS Code with GitHub Copilot, Claude, ChatGPT, and other popular AI assistants. We\'re constantly adding support for more tools based on user requests.',
    },
    {
      question: 'How does Tracy handle data privacy?',
      answer:
        'Your code and prompts stay private. Tracy stores attribution metadata locally and only syncs anonymized analytics to our servers if you opt in. You have full control over what data is shared.',
    },
  ];

  const toggleFAQ = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-24 px-4 md:px-12 lg:px-20 xl:px-[100px] bg-white">
      <div className="max-w-3xl mx-auto">
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.3 }}
          variants={variants.fadeInUp}
        >
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Most common questions
          </h2>
        </motion.div>

        <motion.div
          className="space-y-4"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.2 }}
          variants={variants.staggerContainer}
        >
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 rounded-lg border border-gray-200 overflow-hidden"
              variants={variants.staggerItem}
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-4 flex items-center justify-between text-left hover:bg-gray-100 transition-colors"
              >
                <span className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`text-gray-600 flex-shrink-0 transition-transform duration-200 ${
                    openIndex === index ? 'transform rotate-180' : ''
                  }`}
                  size={20}
                />
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    className="px-6 pb-4"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: isSafari ? 0.2 : 0.3 }}
                  >
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
