import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Lightbulb, TrendingUp, Users, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import Sidebar from "@/components/Sidebar";
import TechBackground from "@/components/TechBackground";

export default function IdeaValidation() {
  const [idea, setIdea] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!idea.trim()) return;

    setIsAnalyzing(true);
    
    // Simulate AI analysis
    setTimeout(() => {
      setResults({
        score: 78,
        marketSize: "$12.3B",
        competition: "Medium",
        viability: "High",
        recommendations: [
          "Focus on college campus partnerships for initial traction",
          "Consider subscription model for regular users",
          "Implement delivery time guarantees as competitive advantage",
          "Start with one university to validate and iterate"
        ]
      });
      setIsAnalyzing(false);
    }, 3000);
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      <TechBackground />
      <div className="relative z-10">
        <Sidebar />
        <div className="lg:ml-64">
          <div className="content-layer relative">
            {/* Header */}
            <header className="py-4 px-6">
              <div className="max-w-4xl mx-auto flex items-center justify-between">
                <Link href="/" className="flex items-center space-x-2 text-purple-400 hover:text-purple-300 transition-colors">
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back to Homepage</span>
                </Link>
                <div className="flex items-center space-x-2">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
                    <Lightbulb className="text-white w-3 h-3" />
                  </div>
                  <span className="font-semibold">Idea Validator</span>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <div className="py-12 px-6">
              <div className="max-w-4xl mx-auto">
                <div className="text-center mb-12">
                  <h1 className="text-4xl font-bold mb-4 gradient-text">
                    Validate Your Startup Idea
                  </h1>
                  <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                    Describe your startup idea and get AI-powered insights on market opportunity, competition, and viability.
                  </p>
                </div>

                <Card className="bg-card-dark/50 border-gray-800">
                  <CardHeader>
                    <CardTitle className="text-white">Describe Your Idea</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      <div>
                        <Label htmlFor="idea" className="text-gray-300">
                          What's your startup idea? Be as detailed as possible.
                        </Label>
                        <Textarea
                          id="idea"
                          value={idea}
                          onChange={(e) => setIdea(e.target.value)}
                          placeholder="e.g., I want to create a food delivery app specifically for college students that focuses on healthy, affordable meals with 15-minute delivery times..."
                          className="mt-2 bg-gray-800 border-gray-700 text-white placeholder-gray-400 min-h-[120px]"
                          required
                        />
                      </div>
                      
                      <Button 
                        type="submit" 
                        disabled={isAnalyzing || !idea.trim()}
                        className="w-full bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600"
                      >
                        {isAnalyzing ? "Analyzing Your Idea..." : "Validate My Idea"}
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Analysis Progress */}
                {isAnalyzing && (
                  <Card className="mt-8 bg-card-dark/50 border-gray-800">
                    <CardContent className="pt-6">
                      <div className="text-center space-y-4">
                        <div className="animate-spin w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full mx-auto"></div>
                        <div className="space-y-2 text-gray-300">
                          <p>🔍 Analyzing market opportunity...</p>
                          <p>📊 Evaluating competition landscape...</p>
                          <p>💡 Generating actionable insights...</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Results */}
                {results && (
                  <div className="mt-8 space-y-6">
                    <Card className="bg-card-dark/50 border-gray-800">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center space-x-2">
                          <TrendingUp className="w-5 h-5 text-green-400" />
                          <span>Validation Results</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid md:grid-cols-4 gap-6">
                          <div className="text-center">
                            <div className="text-3xl font-bold text-green-400 mb-1">
                              {results.score}/100
                            </div>
                            <div className="text-sm text-gray-400">Overall Score</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-blue-400 mb-1">
                              {results.marketSize}
                            </div>
                            <div className="text-sm text-gray-400">Market Size</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-yellow-400 mb-1">
                              {results.competition}
                            </div>
                            <div className="text-sm text-gray-400">Competition</div>
                          </div>
                          <div className="text-center">
                            <div className="text-2xl font-bold text-purple-400 mb-1">
                              {results.viability}
                            </div>
                            <div className="text-sm text-gray-400">Viability</div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>

                    <Card className="bg-card-dark/50 border-gray-800">
                      <CardHeader>
                        <CardTitle className="text-white flex items-center space-x-2">
                          <Target className="w-5 h-5 text-purple-400" />
                          <span>Recommendations</span>
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <ul className="space-y-3">
                          {results.recommendations.map((rec: string, index: number) => (
                            <li key={index} className="flex items-start space-x-3">
                              <div className="w-6 h-6 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                                <span className="text-white text-sm font-semibold">{index + 1}</span>
                              </div>
                              <span className="text-gray-300">{rec}</span>
                            </li>
                          ))}
                        </ul>
                      </CardContent>
                    </Card>

                    <div className="flex justify-center space-x-4">
                      <Button 
                        onClick={() => {
                          setIdea("");
                          setResults(null);
                        }}
                        variant="outline"
                        className="border-gray-700 text-gray-300 hover:bg-gray-800"
                      >
                        Validate Another Idea
                      </Button>
                      <Button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600">
                        <Users className="w-4 h-4 mr-2" />
                        Find Co-founders
                      </Button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}