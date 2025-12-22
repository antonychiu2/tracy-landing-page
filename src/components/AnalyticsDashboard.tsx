import { Code, Clock, TrendingUp } from 'lucide-react';

export function AnalyticsDashboard() {
  return (
    <div className="relative w-full bg-gradient-to-br from-[#1a1a2e] via-[#1f1f3a] to-[#2d1b4e] rounded-2xl p-10 shadow-2xl border border-purple-500/10 overflow-hidden">
      <div className="absolute inset-0 rounded-2xl pointer-events-none">
        <div className="absolute top-0 right-0 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="relative space-y-8">
        <div className="grid grid-cols-3 gap-5">
          <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl p-5 border border-gray-700/30 shadow-lg backdrop-blur-sm hover:border-teal-500/30 transition-all">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500/20 to-blue-600/20 flex items-center justify-center flex-shrink-0 border border-blue-500/20">
                <Code className="text-blue-400" size={22} />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-3 font-medium">Lines of Code</div>
                <div className="flex items-baseline gap-4">
                  <div>
                    <span className="text-teal-400 font-bold text-2xl">120K</span>
                    <span className="text-gray-500 text-xs ml-1.5">AI</span>
                  </div>
                  <div>
                    <span className="text-blue-300 font-semibold text-lg">50K</span>
                    <span className="text-gray-500 text-xs ml-1.5">H</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl p-5 border border-gray-700/30 shadow-lg backdrop-blur-sm hover:border-green-500/30 transition-all">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-green-500/20 to-teal-600/20 flex items-center justify-center flex-shrink-0 border border-green-500/20">
                <Clock className="text-green-400" size={22} />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-3 font-medium">Cycle Time</div>
                <div className="flex items-baseline gap-4">
                  <div>
                    <span className="text-teal-400 font-bold text-2xl">3d</span>
                    <span className="text-gray-500 text-xs ml-1.5">AI</span>
                  </div>
                  <div>
                    <span className="text-blue-300 font-semibold text-lg">8d</span>
                    <span className="text-gray-500 text-xs ml-1.5">H</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl p-5 border border-gray-700/30 shadow-lg backdrop-blur-sm hover:border-purple-500/30 transition-all">
            <div className="flex items-start gap-3">
              <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-purple-500/20 to-pink-600/20 flex items-center justify-center flex-shrink-0 border border-purple-500/20">
                <TrendingUp className="text-purple-400" size={22} />
              </div>
              <div className="flex-1">
                <div className="text-sm text-gray-400 mb-3 font-medium">AI Tool Spend</div>
                <div className="text-teal-400 font-bold text-3xl">$390K</div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 rounded-xl p-8 border border-gray-700/30 shadow-lg backdrop-blur-sm">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-white font-bold text-xl mb-1">ROI Trends</h3>
              <p className="text-gray-400 text-sm">Cycle time improvement over time</p>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-teal-400"></div>
                <span className="text-sm text-gray-300 font-medium">AI</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-cyan-300"></div>
                <span className="text-sm text-gray-300 font-medium">Human</span>
              </div>
            </div>
          </div>

          <div className="relative h-64">
            <svg className="w-full h-full" viewBox="0 0 400 160" preserveAspectRatio="none">
              <defs>
                <linearGradient id="aiGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#14b8a6" stopOpacity="0.3" />
                  <stop offset="100%" stopColor="#14b8a6" stopOpacity="0.05" />
                </linearGradient>
                <linearGradient id="humanGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.2" />
                  <stop offset="100%" stopColor="#67e8f9" stopOpacity="0.02" />
                </linearGradient>
              </defs>

              <path
                d="M 0 120 L 133 110 L 266 95 L 400 75 L 400 160 L 0 160 Z"
                fill="url(#aiGradient)"
              />
              <path
                d="M 0 120 L 133 110 L 266 95 L 400 75"
                fill="none"
                stroke="#14b8a6"
                strokeWidth="2.5"
              />

              <path
                d="M 0 90 L 133 85 L 266 82 L 400 78 L 400 160 L 0 160 Z"
                fill="url(#humanGradient)"
              />
              <path
                d="M 0 90 L 133 85 L 266 82 L 400 78"
                fill="none"
                stroke="#67e8f9"
                strokeWidth="2"
              />

              <circle cx="0" cy="120" r="4" fill="#14b8a6" />
              <circle cx="133" cy="110" r="4" fill="#14b8a6" />
              <circle cx="266" cy="95" r="4" fill="#14b8a6" />
              <circle cx="400" cy="75" r="4" fill="#14b8a6" />

              <circle cx="0" cy="90" r="3" fill="#67e8f9" />
              <circle cx="133" cy="85" r="3" fill="#67e8f9" />
              <circle cx="266" cy="82" r="3" fill="#67e8f9" />
              <circle cx="400" cy="78" r="3" fill="#67e8f9" />
            </svg>

            <div className="absolute bottom-0 left-0 right-0 flex justify-between px-1 text-sm text-gray-400 font-medium">
              <span>Oct</span>
              <span>Nov</span>
              <span>Dec</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
