import { Brain, TrendingUp, Rocket } from "lucide-react";

export default function AIDemo() {
  const features = [
    {
      icon: Brain,
      title: "Natural Language Processing",
      description: "Describe your idea in plain English and get instant, actionable feedback.",
      gradient: "from-blue-500 to-cyan-400"
    },
    {
      icon: TrendingUp,
      title: "Market Analysis", 
      description: "Get comprehensive market size, competition, and opportunity analysis.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: Rocket,
      title: "Actionable Insights",
      description: "Receive specific recommendations and next steps for your startup journey.",
      gradient: "from-purple-400 to-blue-400"
    }
  ];

  return (
    <section className="content-layer relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Meet your <span className="text-purple-400">AI Startup Assistant</span>
          </h2>
          <p className="text-xl text-gray-300">
            See how our AI helps validate your startup idea in real-time
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="terminal-window">
            <div className="terminal-header">
              <div className="terminal-dot bg-red-500"></div>
              <div className="terminal-dot bg-yellow-500"></div>
              <div className="terminal-dot bg-green-500"></div>
              <span className="text-gray-400 text-sm ml-2">AI Validator Terminal</span>
            </div>
            <div className="terminal-content">
              <div className="mb-2">
                <span className="text-purple-400">{'>'}</span> <span className="text-blue-300">AI Validator Terminal</span>
              </div>
              <div className="mb-4">
                <span className="text-purple-400">{'>'}</span> <span className="text-cyan-300">I want to start a food delivery app for college students!</span>
              </div>
              <div className="text-gray-300 space-y-1">
                <div>🔍 Analyzing market opportunity...</div>
                <div>📊 Evaluating competition landscape...</div>
                <div>💡 Generating actionable insights...</div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            {features.map((feature, index) => (
              <div key={index} className="flex items-start space-x-4">
                <div className={`w-12 h-12 bg-gradient-to-r ${feature.gradient} rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <feature.icon className="text-white w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2 text-white">{feature.title}</h3>
                  <p className="text-gray-300">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
