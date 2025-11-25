import { Code2, GitBranch, Eye, Lightbulb } from 'lucide-react';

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
    <section id="how-it-works" className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            HOW IT WORKS
          </h2>
          <p className="text-lg text-gray-600">
            Tracy integrates just as it's part of your workflow—no changes needed
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div key={idx} className="relative">
                <div className="flex flex-col items-center">
                  <div className="w-20 h-20 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold text-2xl mb-4 flex-shrink-0">
                    {step.number}
                  </div>
                  <div className="absolute top-32 left-1/2 transform -translate-x-1/2 hidden md:block">
                    <Icon className="text-blue-600" size={32} />
                  </div>
                </div>

                <div className="mt-4 text-center">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="hidden md:block absolute top-10 -right-4 w-8 h-0.5 bg-gradient-to-r from-blue-600 to-transparent" />
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-20 bg-gray-900 rounded-lg border border-gray-800 p-12">
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-6">
            BUILT FOR FAST-MOVING TEAMS
          </h3>
          <p className="text-lg text-gray-300 leading-relaxed mb-8">
            Tracy is designed for lean developer teams shipping with AI. Get complete visibility without enterprise complexity.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <div className="text-sm font-bold text-blue-400 mb-3 tracking-wide">LIGHTWEIGHT</div>
              <p className="text-gray-400">Minimal overhead, maximum clarity. Works seamlessly with your existing workflow.</p>
            </div>
            <div>
              <div className="text-sm font-bold text-blue-400 mb-3 tracking-wide">ACTIONABLE</div>
              <p className="text-gray-400">Every metric helps you make better code review decisions faster.</p>
            </div>
            <div>
              <div className="text-sm font-bold text-blue-400 mb-3 tracking-wide">DEVELOPER-FIRST</div>
              <p className="text-gray-400">Built by developers for developers. We understand your workflow.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
