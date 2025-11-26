import { CheckCircle2 } from 'lucide-react';

export function ProblemSections() {
  return (
    <div className="space-y-24 py-24 px-4 bg-white">
      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-sm font-bold text-blue-600 mb-4 tracking-wide">STOP GUESSING IN CODE REVIEW</div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Stop wondering which parts of your code are AI-generated. Tracy shows exactly what code came from AI and which prompts created it. Review with confidence, not confusion.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>See AI percentage in each PR at a glance</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Line-by-line attribution with model info</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Click any line for instant AI explanation</span>
              </li>
            </ul>
          </div>
          <div className="space-y-4">
            <div className="bg-gray-900 rounded-xl border border-gray-800 overflow-hidden">
              <div className="flex items-start gap-3 p-4 border-b border-gray-800">
                <div className="w-10 h-10 rounded-full bg-white flex items-center justify-center flex-shrink-0">
                  <span className="text-xl">😊</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="text-sm font-semibold text-white">tracy-ai-code-analyzer</span>
                    <span className="px-2 py-0.5 bg-blue-600 rounded text-xs text-white font-medium">bot</span>
                    <span className="text-xs text-gray-500">commented last week</span>
                  </div>
                </div>
              </div>

              <div className="p-4 space-y-4">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="text-green-500 flex-shrink-0" size={20} />
                  <span className="text-white text-sm">AI code analysis is ready.</span>
                </div>

                <div>
                  <div className="flex items-center gap-2 text-gray-400 text-sm mb-3">
                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    <span className="font-semibold">Analysis Summary:</span>
                  </div>
                  <ul className="space-y-2 text-gray-300 text-sm pl-6">
                    <li>Total lines added: <span className="text-white font-medium">63</span></li>
                    <li>AI-generated lines: <span className="text-blue-400 font-medium">21</span></li>
                    <li>AI percentage: <span className="text-blue-400 font-medium">33%</span></li>
                  </ul>
                </div>

                <a href="#" className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors">
                  View results in Tracy
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="bg-gray-50 rounded-lg p-8 border border-gray-200 order-2 md:order-1">
            <div className="text-sm font-bold text-gray-900 mb-6">Autoresponse</div>
            <div className="space-y-4">
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-gray-200 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900">1. Commented on the code</div>
                    <div className="text-xs text-gray-500 mt-1">Identified potential edge case</div>
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">2 minutes ago</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900">2. Reviewed and approved</div>
                    <div className="text-xs text-gray-500 mt-1">All checks passed</div>
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">5 minutes ago</div>
              </div>
              <div className="bg-white rounded-lg p-4 border border-gray-200">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex-shrink-0 flex items-center justify-center">
                    <CheckCircle2 size={16} className="text-green-600" />
                  </div>
                  <div className="flex-1">
                    <div className="text-sm font-semibold text-gray-900">3. Merged to main</div>
                    <div className="text-xs text-gray-500 mt-1">Deploy initiated</div>
                  </div>
                </div>
                <div className="text-xs text-gray-400 mt-2">8 minutes ago</div>
              </div>
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="text-sm font-bold text-blue-600 mb-4 tracking-wide">UNDERSTAND WHY CODE EXISTS</div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Click any AI-generated line to see the original prompt and get an instant explanation. Tracy captures the full context of how code came to be. It's like Git Blame, but for AI.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>View original prompts that created code</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Get instant explanations from the AI</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Understand AI reasoning and decisions</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="text-sm font-bold text-blue-600 mb-4 tracking-wide">MASTER YOUR AI CODING</div>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              See which prompts work best across your team. Tracy tracks prompt effectiveness, helping you identify patterns that lead to high-quality code. Learn from your team's best practices.
            </p>
            <ul className="space-y-3 text-gray-700">
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Track which prompts generate the best code</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Learn from your team's top performers</span>
              </li>
              <li className="flex gap-3">
                <CheckCircle2 className="text-blue-600 flex-shrink-0" size={20} />
                <span>Improve AI output quality over time</span>
              </li>
            </ul>
          </div>
          <div className="bg-gray-50 rounded-lg p-8 border border-gray-200">
            <div className="bg-white rounded-lg p-6 border border-gray-200">
              <div className="text-sm font-bold text-gray-900 mb-6">Top Prompt Performers</div>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-semibold">
                      SK
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Sarah Kim</div>
                      <div className="text-xs text-gray-500">156 prompts</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-green-600">92%</div>
                    <div className="text-xs text-gray-500">success</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 font-semibold">
                      MJ
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Mike Johnson</div>
                      <div className="text-xs text-gray-500">203 prompts</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-green-600">88%</div>
                    <div className="text-xs text-gray-500">success</div>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center text-purple-600 font-semibold">
                      AL
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-gray-900">Alex Lee</div>
                      <div className="text-xs text-gray-500">127 prompts</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-blue-600">85%</div>
                    <div className="text-xs text-gray-500">success</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
