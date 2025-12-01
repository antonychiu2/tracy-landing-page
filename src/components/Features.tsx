import { motion } from 'framer-motion';
import { Layers, MessageSquare, BarChart3, Zap } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { useIsSafari } from '../hooks/useBrowserDetection';

export function Features() {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);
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
    <section id="features" className="relative py-24 px-4 md:px-12 lg:px-20 xl:px-[100px] bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 overflow-hidden">
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI2MCIgaGVpZ2h0PSI2MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAxMCAwIEwgMCAwIDAgMTAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-40"></div>

      <div className={`absolute top-0 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full ${isSafari ? 'blur-xl' : 'blur-3xl'}`}></div>
      <div className={`absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-500/10 rounded-full ${isSafari ? 'blur-xl' : 'blur-3xl'}`}></div>

      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.3 }}
          variants={variants.staggerContainer}
        >
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 bg-clip-text text-transparent"
            variants={variants.fadeInUp}
            style={{
              textShadow: '0 0 40px rgba(56, 189, 248, 0.3)',
            }}
          >
            WHAT YOU GET
          </motion.h2>
          <motion.div
            className={`max-w-4xl mx-auto bg-slate-800/50 ${isSafari ? 'bg-slate-800/80' : 'backdrop-blur-sm'} border border-slate-700/50 rounded-2xl p-8 shadow-2xl`}
            variants={variants.fadeInUp}
            whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
          >
            <p className="text-lg md:text-xl text-slate-200 leading-relaxed">
              Tracy gives you full visibility into your AI-powered workflow: where AI helped, how it contributed, and why code was generated the way it was. See model attribution, prompt origins, and developer involvement at a glance — all directly inside the tools you already use.
            </p>
          </motion.div>

          <motion.div
            className="mt-12 flex flex-wrap justify-center gap-6"
            variants={variants.fadeInUp}
          >
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/30 border border-blue-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
              <span className="text-sm text-slate-300">Real-time Tracking</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/30 border border-cyan-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse"></div>
              <span className="text-sm text-slate-300">Complete Transparency</span>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-slate-800/30 border border-teal-500/30 rounded-full">
              <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse"></div>
              <span className="text-sm text-slate-300">Zero Configuration</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
