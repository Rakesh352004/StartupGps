import { Brain, Target, Rocket, CheckCircle, ArrowRight } from "lucide-react";

export default function Features() {
  const benefits = [
    {
      icon: CheckCircle,
      title: "Validate Before You Build",
      description: "Save months of development time by validating your idea with real market data and competitor analysis."
    },
    {
      icon: CheckCircle,
      title: "Find Your Dream Team",
      description: "Connect with co-founders who complement your skills and share your entrepreneurial vision."
    },
    {
      icon: CheckCircle,
      title: "Strategic Planning Made Easy",
      description: "Get step-by-step roadmaps with milestones, timelines, and resource requirements."
    }
  ];

  const processes = [
    {
      number: "01",
      icon: Brain,
      title: "AI Analysis",
      description: "Our advanced AI analyzes your idea against market data, competitor landscape, and success patterns."
    },
    {
      number: "02", 
      icon: Target,
      title: "Strategic Insights",
      description: "Receive detailed recommendations on market positioning, target audience, and go-to-market strategy."
    },
    {
      number: "03",
      icon: Rocket,
      title: "Launch Ready",
      description: "Get your complete startup blueprint with actionable steps to turn your idea into a successful business."
    }
  ];

  return (
    <section id="features" className="content-layer relative py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Benefits Section */}
        <div className="text-center mb-20">
          <h2 className="text-5xl md:text-6xl font-bold mb-8">
            <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
              Why Entrepreneurs Choose
            </span>
            <br />
            <span className="bg-gradient-to-r from-purple-400 to-blue-500 bg-clip-text text-transparent">
              Startup GPS
            </span>
          </h2>
          <p className="text-2xl text-gray-300 max-w-4xl mx-auto font-light">
            Join thousands of successful entrepreneurs who've built their startups with our AI-powered platform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-32">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex items-start space-x-4">
              <div className="w-8 h-8 bg-gradient-to-r from-green-400 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                <benefit.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-3">{benefit.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{benefit.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Process Section */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              How It Works
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Our proven 3-step process transforms your startup idea into a comprehensive business plan
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          {processes.map((process, index) => (
            <div key={index} className="relative">
              <div className="text-center">
                <div className="relative mb-8">
                  <div className="w-24 h-24 bg-gradient-to-r from-purple-600 to-blue-600 rounded-3xl flex items-center justify-center mx-auto mb-4 shadow-2xl">
                    <process.icon className="w-12 h-12 text-white" />
                  </div>
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-r from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center text-white font-black text-lg">
                    {process.number}
                  </div>
                </div>
                <h3 className="text-2xl font-bold text-white mb-4">{process.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">{process.description}</p>
              </div>
              
              {/* Arrow connector */}
              {index < processes.length - 1 && (
                <div className="hidden md:block absolute top-12 -right-6 transform translate-x-full">
                  <ArrowRight className="w-8 h-8 text-purple-400" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
