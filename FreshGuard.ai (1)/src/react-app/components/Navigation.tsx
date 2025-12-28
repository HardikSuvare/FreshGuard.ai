import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import { Leaf, Home, LogOut, Sparkles, Info } from "lucide-react";

export default function Navigation() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav className="bg-white shadow-lg border-b border-emerald-100 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => navigate("/dashboard")}>
            <div className="bg-gradient-to-br from-emerald-400 via-green-500 to-teal-500 p-3 rounded-xl shadow-lg group-hover:shadow-xl transition-all group-hover:scale-110">
              <Leaf className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="text-2xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                FreshGuard.ai
              </span>
              <p className="text-xs text-gray-500 font-medium">Smart Food Tracker</p>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => navigate("/dashboard")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all font-medium"
            >
              <Home className="w-5 h-5" />
              <span className="hidden md:inline">Dashboard</span>
            </button>

            <button
              onClick={() => navigate("/about")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-gray-700 hover:bg-emerald-50 hover:text-emerald-600 transition-all font-medium"
            >
              <Info className="w-5 h-5" />
              <span className="hidden md:inline">About</span>
            </button>

            <button
              onClick={() => navigate("/add-food")}
              className="relative flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 text-white font-semibold shadow-lg hover:shadow-2xl transition-all transform hover:scale-105 animate-pulse hover:animate-none"
            >
              <Sparkles className="w-5 h-5" />
              <span>Add Food</span>
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-bounce">
                +
              </div>
            </button>

            {/* User Menu */}
            <div className="flex items-center gap-3 pl-4 border-l-2 border-emerald-200">
              {user?.google_user_data?.picture && (
                <img
                  src={user.google_user_data.picture}
                  alt={user.email}
                  className="w-10 h-10 rounded-full border-3 border-emerald-400 shadow-md hover:border-emerald-500 transition-all"
                />
              )}
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 px-3 py-2 rounded-lg text-gray-600 hover:text-red-600 hover:bg-red-50 transition-all"
                title="Logout"
              >
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
