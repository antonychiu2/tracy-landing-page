import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { useIsSafari } from '../hooks/useBrowserDetection';

export function Hero() {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);

  const handleSignUpClick = () => {
    const signupForm = document.getElementById('signup-form');
    if (signupForm) {
      signupForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <section className="relative min-h-screen bg-gray-900 flex items-center justify-center px-4 md:px-12 lg:px-20 xl:px-[100px] pt-24 pb-16">
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className={`absolute w-96 h-96 -top-48 -left-48 bg-blue-500/10 rounded-full ${isSafari ? 'blur-xl' : 'blur-3xl'}`}
          animate={isSafari ? { y: [0, 20, 0] } : { y: [0, 30, 0], scale: [1, 1.1, 1] }}
          transition={{
            duration: isSafari ? 10 : 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        {!isSafari && (
          <motion.div
            className="absolute w-96 h-96 -bottom-48 -right-48 bg-blue-500/10 rounded-full blur-3xl"
            animate={{
              y: [0, -30, 0],
              scale: [1, 1.1, 1]
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              ease: "easeInOut",
              delay: 1
            }}
          />
        )}
      </div>

      <motion.div
        className="max-w-4xl mx-auto text-center relative z-10"
        variants={variants.staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-sm font-medium mb-8"
          variants={variants.scaleIn}
        >
          <Sparkles size={16} />
          <span>AI-Powered Developer Analytics</span>
        </motion.div>

        <motion.h1
          className="text-5xl md:text-7xl font-bold text-white mb-6 tracking-tight leading-tight"
          variants={variants.fadeInUp}
        >
          Level Up Your AI Coding Skills with Tracy — Your AI Coding Companion
        </motion.h1>

        <motion.p
          className="text-lg md:text-xl text-gray-400 mb-12 leading-relaxed max-w-2xl mx-auto"
          variants={variants.fadeInUp}
        >
          Get smart, actionable insights that make your AI-powered coding better every day.
        </motion.p>

        <motion.div
          className="max-w-md mx-auto"
          variants={variants.staggerItem}
        >
          <button
            onClick={handleSignUpClick}
            className="px-8 py-4 bg-white hover:bg-gray-100 text-gray-900 font-semibold rounded-lg transition-colors text-lg"
          >
            Sign up
          </button>
          <p className="text-sm text-gray-500 mt-4">
            Sign up now - Early access, for the first 100 spots
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
