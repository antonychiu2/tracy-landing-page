import { Code2, GitBranch, Terminal, Shield } from 'lucide-react';

export function Integrations() {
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
      items: ['VS Code', 'Cursor', 'JetBrains', 'Vim', 'Emacs'],
    },
    security: {
      title: 'Security Tools',
      icon: Shield,
      items: ['Snyk', 'SonarQube', 'Checkmarx', 'Veracode'],
    },
  };

  return (
    <section className="py-24 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Tracy integrates with the tools you're already using.
          </h2>
          <p className="text-lg text-gray-600">
            No need to change your development process
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {Object.values(integrations).map((category, idx) => {
            const Icon = category.icon;
            return (
              <div
                key={idx}
                className="bg-white rounded-lg border border-gray-200 p-6 hover:shadow-md transition-shadow"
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
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
