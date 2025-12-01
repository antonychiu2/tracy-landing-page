import { motion } from 'framer-motion';
import { Code2, GitBranch, Terminal, Shield } from 'lucide-react';
import { getAnimationVariants } from '../utils/animations';
import { useIsSafari } from '../hooks/useBrowserDetection';

export function Integrations() {
  const isSafari = useIsSafari();
  const variants = getAnimationVariants(isSafari);
  const integrations = {
    aiTools: {
      title: 'AI Tools',
      icon: Code2,
      items: ['Cursor', 'ChatGPT', 'Claude', 'GitHub Copilot', 'Gemini'],
    },
    versionControl: {
      title: 'Version Control',
      icon: GitBranch,
      items: ['GitHub', 'GitLab', 'Bitbucket', 'Azure DevOps'],
    },
    ides: {
      title: 'IDEs',
      icon: Terminal,
      items: ['VS Code', 'Cursor'],
    },
    security: {
      title: 'Security Tools',
      icon: Shield,
      items: ['Snyk', 'SonarQube', 'Checkmarx', 'Veracode'],
    },
  };

  return (
    <section className="hidden py-24 px-4 md:px-12 lg:px-20 xl:px-[100px] bg-gray-50">
      <div className="max-w-6xl mx-auto">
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
            Tracy integrates with the tools you're already using.
          </motion.h2>
          <motion.p
            className="text-lg text-gray-600"
            variants={variants.fadeInUp}
          >
            No need to change your development process
          </motion.p>
        </motion.div>

        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: isSafari ? 0.4 : 0.2 }}
          variants={variants.staggerContainer}
        >
          {Object.values(integrations).map((category, idx) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={idx}
                className="bg-white rounded-lg border border-gray-200 p-6 transition-shadow"
                variants={variants.scaleIn}
                whileHover={{ y: -5, shadow: "0 10px 30px rgba(0,0,0,0.1)" }}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 bg-blue-50 rounded-lg">
                    <Icon className="text-blue-600" size={20} />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {category.title}
                  </h3>
                </div>
                <ul className="space-y-2">
                  {category.items.map((item, itemIdx) => (
                    <li
                      key={itemIdx}
                      className="text-sm text-gray-600 flex items-center gap-2"
                    >
                      <span className="w-1.5 h-1.5 bg-blue-600 rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
