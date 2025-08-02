import { Lightbulb, Users, Map } from "lucide-react";

export default function Features() {
  const features = [
    {
      icon: Lightbulb,
      title: "Idea Validator",
      description: "AI-powered research & scoring system to assess your startup idea with market analysis and feasibility scoring.",
      gradient: "from-blue-500 to-cyan-400",
      highlight: false
    },
    {
      icon: Users,
      title: "Team Builder", 
      description: "Find the right people based on skill & vision alignment. Connect with co-founders and early employees.",
      gradient: "from-purple-500 to-pink-500",
      highlight: false
    },
    {
      icon: Map,
      title: "Roadmap Generator",
      description: "Get an actionable startup roadmap based on your goals, timeline, and available resources.",
      gradient: "from-purple-400 to-blue-400",
      highlight: true
    }
  ];

  return (
    <section id="features" className="content-layer relative py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">
            Everything you need to <span className="text-purple-400">launch successfully</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our AI-powered platform provides all the tools and insights you need to turn your startup idea into reality.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`feature-card rounded-xl p-8 ${
                feature.highlight 
                  ? 'bg-gradient-to-br from-purple-900/20 to-blue-900/20' 
                  : ''
              }`}
            >
              <div className={`w-16 h-16 bg-gradient-to-r ${feature.gradient} rounded-xl flex items-center justify-center mb-6`}>
                <feature.icon className="text-white w-8 h-8" />
              </div>
              <h3 className={`text-2xl font-bold mb-4 ${
                feature.highlight ? 'text-purple-300' : 'text-white'
              }`}>
                {feature.title}
              </h3>
              <p className="text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
