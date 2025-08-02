import { Link } from "wouter";
import { ArrowRight, Rocket, Sparkles } from "lucide-react";

export default function CTA() {
  return (
    <section className="content-layer relative py-32 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <div className="relative">
          {/* Background glow effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 via-blue-600/20 to-purple-600/20 rounded-3xl blur-3xl transform scale-110"></div>
          
          <div className="relative bg-gray-900/40 backdrop-blur-xl border border-gray-700/50 rounded-3xl p-16 shadow-2xl">
            <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-purple-500/10 to-blue-500/10 border border-purple-500/30 rounded-full text-purple-300 text-sm font-semibold mb-8 backdrop-blur-sm">
              <Sparkles className="w-4 h-4 mr-2" />
              Ready to Launch?
            </div>
            
            <h2 className="text-5xl md:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-white via-purple-200 to-blue-200 bg-clip-text text-transparent">
                Turn Your Idea Into
              </span>
              <br />
              <span className="bg-gradient-to-r from-purple-400 via-purple-500 to-blue-500 bg-clip-text text-transparent">
                A Successful Startup
              </span>
            </h2>
            
            <p className="text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Join thousands of entrepreneurs who've validated their ideas and built successful businesses with our AI-powered platform.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/validate">
                <button className="group relative bg-gradient-to-r from-purple-600 via-purple-500 to-blue-600 hover:from-purple-700 hover:via-purple-600 hover:to-blue-700 px-12 py-5 rounded-2xl font-bold text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-purple-500/25 inline-flex items-center space-x-3">
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-70 group-hover:opacity-100 transition-opacity"></div>
                  <div className="relative flex items-center space-x-3">
                    <Rocket className="w-6 h-6" />
                    <span>Start Building Today</span>
                    <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </div>
                </button>
              </Link>
              
              <div className="text-gray-400 text-lg">
                <span className="font-semibold text-white">Free to start</span> • No credit card required
              </div>
            </div>
            
            <div className="mt-16 pt-8 border-t border-gray-700/50">
              <div className="flex flex-wrap items-center justify-center gap-8 text-gray-400">
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span>AI-Powered Analysis</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span>Expert Team Matching</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                  <span>Strategic Roadmaps</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}