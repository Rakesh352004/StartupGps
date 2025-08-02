import { useState } from "react";
import { Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      // TODO: Implement newsletter subscription
      alert("Thank you for subscribing! (This is a demo)");
      setEmail("");
    }
  };

  return (
    <section className="content-layer relative py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">
          Stay ahead of the <span className="text-purple-400">startup curve</span>
        </h2>
        <p className="text-xl text-gray-300 mb-8">
          Get weekly insights, startup tips, and early access to new features. Join 25,000+ entrepreneurs.
        </p>
        
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
          <input 
            type="email" 
            placeholder="Enter your email" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 px-4 py-3 bg-card-dark border border-gray-700 rounded-lg focus:outline-none focus:border-purple-500 text-white placeholder-gray-400"
            required
          />
          <button 
            type="submit"
            className="bg-gradient-to-r from-purple-600 to-purple-500 hover:from-purple-700 hover:to-purple-600 px-6 py-3 rounded-lg font-semibold transition-all duration-200 transform hover:scale-105 flex items-center justify-center space-x-2"
          >
            <Mail className="w-4 h-4" />
            <span>Subscribe</span>
          </button>
        </form>
      </div>
    </section>
  );
}
