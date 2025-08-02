import { Link } from "wouter";
import { Rocket } from "lucide-react";

export default function Header() {
  return (
    <header className="content-layer relative z-50 py-4 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link href="/" className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center">
            <Rocket className="text-white w-4 h-4" />
          </div>
          <span className="text-xl font-bold">Startup GPS</span>
        </Link>
        
        <nav className="hidden md:flex items-center space-x-8">
          <a href="#features" className="text-gray-300 hover:text-white transition-colors duration-200">Features</a>
          <a href="#about" className="text-gray-300 hover:text-white transition-colors duration-200">About</a>
          <a href="#contact" className="text-gray-300 hover:text-white transition-colors duration-200">Contact</a>
        </nav>

        <div className="flex items-center space-x-4">
          <button className="text-gray-300 hover:text-white transition-colors duration-200">Login</button>
          <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105">
            Register
          </button>
        </div>
      </div>
    </header>
  );
}
