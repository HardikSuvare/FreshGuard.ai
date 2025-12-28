import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import Navigation from "@/react-app/components/Navigation";
import { Leaf, Target, Heart, Lightbulb, TrendingDown, DollarSign, Globe, ArrowRight } from "lucide-react";

export default function AboutPage() {
  const { user } = useAuth();
  const navigate = useNavigate();

  return (
    <div className="min-h-screen gradient-bg">
      {user && <Navigation />}

      <div className="container mx-auto px-4 py-12 max-w-6xl">
        {/* Hero Section */}
        <div className="text-center mb-16 animate-fade-in">
          <div className="flex justify-center mb-6">
            <div className="bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 p-8 rounded-3xl shadow-2xl animate-float">
              <Leaf className="w-24 h-24 text-white" />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
            About FreshGuard.ai
          </h1>
          
          <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
            Smart Food Management for a Sustainable Future
          </p>
        </div>

        {/* Mission Statement */}
        <div className="card p-10 md:p-12 mb-12 bg-gradient-to-br from-white to-emerald-50 shadow-2xl animate-slide-up">
          <div className="prose prose-lg max-w-none">
            <p className="text-xl text-gray-700 leading-relaxed mb-6">
              <span className="font-bold text-emerald-600">FreshGuard AI</span> is a smart food management solution designed to help households reduce food wastage, save money, and build responsible consumption habits. Many people forget what food they have stored, miss expiry dates, and end up throwing away items that could have been used. FreshGuard AI solves this problem by intelligently tracking food items, monitoring freshness, and reminding users at the right time.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              With a simple yet powerful system, users can add food items along with purchase and expiry dates, while FreshGuard AI automatically tracks their lifecycle. The system continuously evaluates how long each item will remain usable, categorizes them as <span className="font-semibold text-green-600">Fresh</span>, <span className="font-semibold text-yellow-600">Expiring Soon</span>, or <span className="font-semibold text-red-600">Expired</span>, and sends timely reminders so nothing goes unnoticed. A clean and intuitive dashboard provides a complete overview, helping users make smarter consumption decisions.
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed mb-6">
              FreshGuard AI goes beyond convenience — it represents a step toward sustainability and smarter living. By reducing avoidable food waste, it not only helps families financially but also contributes to environmental conservation and food responsibility.
            </p>
            
            <p className="text-xl text-gray-800 font-bold leading-relaxed">
              Our vision is to empower every household with intelligent food management, bringing technology and awareness together to create meaningful impact.
            </p>
          </div>
        </div>

        {/* Core Features */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">How FreshGuard.ai Works</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="card p-8 text-center hover:scale-105 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-gradient-to-r from-blue-400 to-indigo-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Target className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Track Everything</h3>
              <p className="text-gray-600 text-lg">
                Add food items with photos, expiry dates, and categories. Never lose track of what's in your pantry or fridge.
              </p>
            </div>

            <div className="card p-8 text-center hover:scale-105 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Lightbulb className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Smart Monitoring</h3>
              <p className="text-gray-600 text-lg">
                Automatic categorization of items based on freshness. Get alerts for items expiring soon.
              </p>
            </div>

            <div className="card p-8 text-center hover:scale-105 transition-all duration-300 animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="bg-gradient-to-r from-green-400 to-emerald-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
                <Heart className="w-10 h-10 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Make an Impact</h3>
              <p className="text-gray-600 text-lg">
                Reduce waste, save money, and contribute to a more sustainable planet with every item you track.
              </p>
            </div>
          </div>
        </div>

        {/* Benefits */}
        <div className="mb-12">
          <h2 className="text-4xl font-bold text-center mb-10 text-gray-800">The Triple Win</h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border-2 border-emerald-200 hover:shadow-xl transition-all animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <div className="bg-emerald-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <TrendingDown className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Environmental Impact</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Every food item saved from waste means less methane in landfills and reduced carbon footprint. Together, we can make a difference.
              </p>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 hover:shadow-xl transition-all animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <div className="bg-blue-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <DollarSign className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Financial Savings</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Stop throwing money in the trash. The average household wastes $1,500 annually on unused food. Start saving today.
              </p>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border-2 border-purple-200 hover:shadow-xl transition-all animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <div className="bg-purple-500 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Globe className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Social Responsibility</h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                Build better consumption habits and set an example. Your actions inspire others to join the movement against food waste.
              </p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-3xl shadow-2xl p-12 md:p-16 animate-slide-up">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
            Join the Movement
          </h2>
          <p className="text-xl text-emerald-50 mb-8 max-w-2xl mx-auto">
            Every household that tracks their food makes a difference. Start your journey toward smarter, more sustainable living today.
          </p>
          <button
            onClick={() => navigate(user ? "/dashboard" : "/")}
            className="bg-white text-emerald-600 px-10 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-2xl transform hover:scale-105 transition-all inline-flex items-center gap-2"
          >
            {user ? "Go to Dashboard" : "Get Started Free"}
            <ArrowRight className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
}
