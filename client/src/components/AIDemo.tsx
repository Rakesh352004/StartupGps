import { Sparkles, BarChart3, Target, ArrowRight } from "lucide-react";

export default function AIDemo() {
  const results = [
    {
      metric: "Market Size",
      value: "$2.4B",
      change: "+12%",
      positive: true
    },
    {
      metric: "Competition Level",
      value: "Medium",
      change: "Favorable",
      positive: true
    },
    {
      metric: "Success Probability",
      value: "78%",
      change: "High",
      positive: true
    }
  ];

  return (
    <section className="content-layer relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              See AI in Action
            </span>
          </h2>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto font-light">
            Watch how our AI transforms a simple idea into comprehensive market insights in seconds
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Demo Terminal */}
          <div className="order-2 lg:order-1">
            <div className="bg-gray-900/60 backdrop-blur-xl border border-gray-700/50 rounded-3xl overflow-hidden shadow-2xl">
              <div className="bg-gray-800/80 px-6 py-4 flex items-center space-x-3 border-b border-gray-700/50">
                <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-gray-400 text-sm ml-4 font-mono">Startup GPS AI</span>
              </div>
              
              <div className="p-8 font-mono text-sm space-y-4">
                <div className="flex items-center space-x-2">
                  <span className="text-purple-400 font-bold">$</span>
                  <span className="text-blue-300">Enter your startup idea:</span>
                </div>
                
                <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700/30">
                  <span className="text-cyan-300">
                    "I want to create a sustainable fashion marketplace that connects eco-conscious consumers with ethical clothing brands"
                  </span>
                </div>
                
                <div className="space-y-2 text-gray-300">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                    <span>🔍 Analyzing market trends...</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                    <span>📊 Evaluating competitors...</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                    <span>💡 Generating insights...</span>
                  </div>
                </div>
                
                <div className="border-t border-gray-700/50 pt-4">
                  <div className="text-green-400 font-semibold mb-2">✅ Analysis Complete</div>
                  <div className="space-y-1 text-xs text-gray-400">
                    <div>Market opportunity: Strong</div>
                    <div>Competition level: Moderate</div>
                    <div>Recommended next steps: 3 actions identified</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Results Panel */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-full text-green-400 text-sm font-medium mb-6">
                <Sparkles className="w-4 h-4 mr-2" />
                Instant Results
              </div>
              
              <h3 className="text-3xl font-bold text-white mb-6">
                Get Comprehensive Market Analysis in 
                <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent"> Seconds</span>
              </h3>
              
              <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                Our AI processes thousands of data points to give you actionable insights about your startup idea's potential.
              </p>
            </div>

            <div className="space-y-4">
              {results.map((result, index) => (
                <div key={index} className="bg-gray-900/40 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                      <BarChart3 className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-gray-300 text-sm">{result.metric}</div>
                      <div className="text-white font-bold text-lg">{result.value}</div>
                    </div>
                  </div>
                  <div className={`flex items-center space-x-1 text-sm font-medium ${result.positive ? 'text-green-400' : 'text-red-400'}`}>
                    <span>{result.change}</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              ))}
            </div>

            <div className="pt-4">
              <div className="flex items-center space-x-2 text-purple-400">
                <Target className="w-5 h-5" />
                <span className="font-medium">Plus detailed recommendations and next steps</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
