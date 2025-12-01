import { motion } from 'framer-motion';
import { Linkedin, Github, Mail, MessageSquare } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { useIsSafari } from '../hooks/useBrowserDetection';

export function Footer() {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);
  const contactCards = [
    {
      icon: MessageSquare,
      label: 'Get Our Newsletter',
      href: 'https://content.mobb.ai/contact?_gl=1*1nyc1go*_gcl_au*NDk3MDQwNjA4LjE3NjMzODk5Mzc.'
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/company/mobbai/'
    },
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/mobb-dev'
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
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.2 }}
          variants={variants.staggerContainer}
        >
          {contactCards.map((card, idx) => {
            const Icon = card.icon;
            return (
              <motion.a
                key={idx}
                href={card.href}
                className={`group relative flex flex-col items-center justify-center p-12 rounded-2xl border border-gray-700 hover:border-gray-500 transition-all duration-300 bg-gradient-to-b from-gray-900/50 to-black/50 ${isSafari ? 'bg-gray-900/80' : 'backdrop-blur-sm'}`}
                variants={variants.staggerItem}
                whileHover={{ y: -5 }}
              >
                {idx === 0 ? (
                  <img src="/mobb_logo_white copy.svg" alt="Mobb" className="w-16 h-16 mb-6 group-hover:scale-110 transition-transform" />
                ) : (
                  <Icon className="w-16 h-16 mb-6 text-white group-hover:scale-110 transition-transform" />
                )}
                <span className="text-base font-medium">{card.label}</span>
              </motion.a>
            );
          })}
        </motion.div>
      </div>
    </footer>
  );
}
