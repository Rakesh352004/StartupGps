export default function Header() {
  return (
    <header className="content-layer relative z-30 py-4 px-6 lg:ml-64">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="text-sm text-gray-400 hidden md:block">
          Welcome to <span className="text-purple-400 font-semibold">Startup GPS</span> - Your AI-powered startup companion
        </div>
        
        {/* Mobile welcome text */}
        <div className="text-sm text-gray-400 md:hidden">
          <span className="text-purple-400 font-semibold">Startup GPS</span>
        </div>
        
        <div className="flex items-center space-x-3">
          <button className="text-gray-300 hover:text-white transition-colors duration-200 px-3 py-2 rounded-lg hover:bg-gray-800/50 text-sm">
            Sign In
          </button>
          <button className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 px-4 py-2 rounded-lg font-medium transition-all duration-200 transform hover:scale-105 text-white text-sm">
            Register
          </button>
        </div>
      </div>
    </header>
  );
}
