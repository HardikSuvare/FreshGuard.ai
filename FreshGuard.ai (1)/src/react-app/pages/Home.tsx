import { useEffect } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import { Leaf, TrendingDown, DollarSign, Users, Sparkles, CheckCircle } from "lucide-react";

export default function HomePage() {
  const { user, isPending, redirectToLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isPending && user) {
      navigate("/dashboard");
    }
  }, [user, isPending, navigate]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent mx-auto mb-4"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen gradient-bg">
      {/* Hero Section */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-5xl mx-auto animate-fade-in">
          <div className="flex justify-center mb-8">
            <div className="bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 p-6 rounded-3xl shadow-2xl animate-float">
              <Leaf className="w-20 h-20 text-white" />
            </div>
          </div>
          
          <h1 className="text-6xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-emerald-600 via-green-600 to-teal-600 bg-clip-text text-transparent">
            FreshGuard.ai
          </h1>
          
          <p className="text-2xl md:text-3xl text-gray-700 mb-4 font-bold">
            Smart Food Waste Prevention Assistant
          </p>
          
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto leading-relaxed">
            Track your food inventory with photos, get expiry alerts, and reduce waste with AI-powered insights. 
            Save money, help the planet, and never waste food again. 🌍
          </p>

          <button
            onClick={redirectToLogin}
            className="btn-primary text-xl px-12 py-5 inline-flex items-center gap-3 shadow-2xl hover:shadow-3xl transform hover:scale-110"
          >
            <Sparkles className="w-6 h-6" />
            Get Started with Google
          </button>

          <p className="mt-4 text-gray-500 text-sm">Free to use • No credit card required</p>
        </div>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-8 mt-24 max-w-6xl mx-auto stagger-animation">
          <div className="card p-10 text-center hover:scale-110 transition-transform bg-gradient-to-br from-white to-emerald-50 border-2 border-emerald-200 hover:shadow-2xl">
            <div className="bg-gradient-to-r from-emerald-400 to-green-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <TrendingDown className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Reduce Waste</h3>
            <p className="text-gray-600 text-lg">
              Track expiry dates with photo inventory and get timely alerts before food spoils
            </p>
          </div>

          <div className="card p-10 text-center hover:scale-110 transition-transform bg-gradient-to-br from-white to-green-50 border-2 border-green-200 hover:shadow-2xl">
            <div className="bg-gradient-to-r from-green-400 to-teal-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <DollarSign className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Save Money</h3>
            <p className="text-gray-600 text-lg">
              Stop throwing away groceries and see your savings grow month after month
            </p>
          </div>

          <div className="card p-10 text-center hover:scale-110 transition-transform bg-gradient-to-br from-white to-teal-50 border-2 border-teal-200 hover:shadow-2xl">
            <div className="bg-gradient-to-r from-teal-400 to-cyan-500 w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl">
              <Users className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-gray-800">Share Surplus</h3>
            <p className="text-gray-600 text-lg">
              Connect with local organizations to donate excess food and help your community
            </p>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="mt-24 max-w-4xl mx-auto animate-slide-up">
          <h2 className="text-4xl font-bold text-center mb-12 text-gray-800">
            Why Choose FreshGuard.ai?
          </h2>
          <div className="grid md:grid-cols-2 gap-6 stagger-animation">
            <div className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <CheckCircle className="w-8 h-8 text-emerald-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Photo Inventory</h4>
                <p className="text-gray-600">Upload images of your food items for easy visual identification</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <CheckCircle className="w-8 h-8 text-emerald-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Smart Alerts</h4>
                <p className="text-gray-600">Get notified before food expires so you can use it in time</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <CheckCircle className="w-8 h-8 text-emerald-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Easy Organization</h4>
                <p className="text-gray-600">Categorize and search your inventory with powerful filters</p>
              </div>
            </div>
            <div className="flex items-start gap-4 bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-all">
              <CheckCircle className="w-8 h-8 text-emerald-500 flex-shrink-0 mt-1" />
              <div>
                <h4 className="font-bold text-lg text-gray-800 mb-2">Mobile Friendly</h4>
                <p className="text-gray-600">Works seamlessly on all devices - desktop, tablet, and mobile</p>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-24 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-3xl shadow-2xl p-10 md:p-16 max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-12 text-white">
            The Impact of Food Waste
          </h2>
          <div className="grid md:grid-cols-3 gap-12 text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
              <p className="text-6xl font-bold text-white mb-3">1/3</p>
              <p className="text-white text-lg font-semibold">of food produced globally is wasted</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
              <p className="text-6xl font-bold text-white mb-3">$1,500</p>
              <p className="text-white text-lg font-semibold">average annual household food waste</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-8">
              <p className="text-6xl font-bold text-white mb-3">8-10%</p>
              <p className="text-white text-lg font-semibold">of global greenhouse gas emissions</p>
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-24 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            Ready to Make a Difference?
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            Join thousands reducing food waste and saving money
          </p>
          <button
            onClick={redirectToLogin}
            className="btn-primary text-xl px-12 py-5 inline-flex items-center gap-3 shadow-2xl"
          >
            <Sparkles className="w-6 h-6" />
            Start Tracking for Free
          </button>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-12 border-t border-emerald-200 mt-16">
        <div className="flex justify-center gap-6 mb-4">
          <button
            onClick={() => navigate("/about")}
            className="text-emerald-600 hover:text-emerald-700 font-semibold hover:underline transition-all"
          >
            About Us
          </button>
        </div>
        <p className="text-gray-600 text-lg">© 2024 FreshGuard.ai - Smart Food Waste Prevention</p>
        <p className="text-gray-500 mt-2">Helping households save money and protect the planet 🌱</p>
      </footer>
    </div>
  );
}
