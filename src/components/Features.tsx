import { Layers, MessageSquare, BarChart3, Zap } from 'lucide-react';

export function Features() {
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
    <section id="features" className="py-24 px-4 bg-white">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            WHAT YOU GET
          </h2>
          <p className="text-lg text-gray-600">
            Everything you need to understand and optimize your AI coding workflow
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {features.map((feature, idx) => {
            const Icon = feature.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-lg border border-gray-200 p-8 hover:shadow-md transition-shadow duration-200"
              >
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-blue-50 rounded-lg flex-shrink-0">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-600 leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
