import { useState } from "react";
import { Link, useLocation } from "wouter";
import { 
  Rocket, 
  Lightbulb, 
  Search, 
  Users, 
  Map, 
  LayoutDashboard, 
  HelpCircle, 
  Mail,
  Menu,
  X
} from "lucide-react";

export default function Sidebar() {
  const [location] = useLocation();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { icon: Lightbulb, label: "Idea Validation", href: "/validate", active: location === "/validate" },
    { icon: Search, label: "Research Advisor", href: "/research", active: location === "/research" },
    { icon: Users, label: "Team Finder", href: "/team", active: location === "/team" },
    { icon: Map, label: "Roadmap", href: "/roadmap", active: location === "/roadmap" },
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard", active: location === "/dashboard" },
    { icon: HelpCircle, label: "Help", href: "/help", active: location === "/help" },
    { icon: Mail, label: "Contact", href: "/contact", active: location === "/contact" }
  ];

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-lg flex items-center justify-center text-white hover:bg-gray-800 transition-colors"
      >
        {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`
        fixed left-0 top-0 h-full w-64 bg-gray-900/95 backdrop-blur-sm border-r border-gray-800 z-40
        transform transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-800">
            <Link href="/" className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-blue-500 rounded-xl flex items-center justify-center">
                <Rocket className="text-white w-5 h-5" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Startup GPS</h1>
                <p className="text-xs text-gray-400">AI-Powered Platform</p>
              </div>
            </Link>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => (
                <li key={item.href}>
                  <Link href={item.href}>
                    <div
                      className={`
                        flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 cursor-pointer
                        ${item.active 
                          ? 'bg-purple-600 text-white shadow-lg' 
                          : 'text-gray-300 hover:bg-gray-800 hover:text-white'
                        }
                      `}
                      onClick={() => setIsOpen(false)}
                    >
                      <item.icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-gray-800">
            <div className="flex items-center space-x-4">
              <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 px-4 py-2 rounded-lg font-medium transition-all duration-200 text-sm">
                Sign In
              </button>
              <button className="px-4 py-2 border border-gray-700 rounded-lg text-gray-300 hover:bg-gray-800 transition-colors text-sm">
                Register
              </button>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}