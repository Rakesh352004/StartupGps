import { Link } from "wouter";
import { ArrowRight, Sparkles, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="content-layer relative py-32 px-6 text-center">
      <div className="max-w-5xl mx-auto">
        {/* Badge */}
        <div className="inline-flex items-center px-4 py-2 bg-purple-500/10 border border-purple-500/20 rounded-full text-purple-300 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4 mr-2" />
          AI-Powered Startup Platform
        </div>
        
        <h1 className="text-6xl md:text-7xl font-bold mb-8 gradient-text leading-tight">
          Navigate Your <span className="text-purple-400">Startup</span><br />
          Journey with AI
        </h1>
        
        <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed">
          Validate ideas, find your team, and generate roadmaps – all in one place.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/validate">
            <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 px-8 py-4 rounded-xl font-bold text-lg transition-all duration-200 transform hover:scale-105 animate-glow inline-flex items-center space-x-2 shadow-xl">
              <Zap className="w-5 h-5" />
              <span>Get Started Free</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </Link>
          
          <button className="px-8 py-4 border border-gray-600 hover:border-purple-500 rounded-xl font-semibold text-lg transition-all duration-200 text-gray-300 hover:text-white hover:bg-gray-800/50">
            Watch Demo
          </button>
        </div>

        {/* Key Features Preview */}
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300">
            <div className="text-2xl font-bold text-purple-400 mb-2">Idea Validation</div>
            <div className="text-gray-400">AI-powered market analysis</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300">
            <div className="text-2xl font-bold text-blue-400 mb-2">Team Building</div>
            <div className="text-gray-400">Find perfect co-founders</div>
          </div>
          <div className="bg-gray-900/30 backdrop-blur-sm border border-gray-800 rounded-xl p-6 hover:border-purple-500/30 transition-all duration-300">
            <div className="text-2xl font-bold text-green-400 mb-2">Smart Roadmaps</div>
            <div className="text-gray-400">Generate actionable plans</div>
          </div>
        </div>
      </div>
    </section>
  );
}
