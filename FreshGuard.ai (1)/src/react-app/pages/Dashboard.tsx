import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import Navigation from "@/react-app/components/Navigation";
import FoodCard from "@/react-app/components/FoodCard";
import StatsCard from "@/react-app/components/StatsCard";
import { useFoodItems } from "@/react-app/hooks/useFoodItems";
import { Package, AlertTriangle, CheckCircle, Search, Sparkles, Plus } from "lucide-react";

export default function DashboardPage() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const { items, loading, deleteItem, updateItem } = useFoodItems();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<string>("all");

  useEffect(() => {
    if (!isPending && !user) {
      navigate("/");
    }
  }, [user, isPending, navigate]);

  if (isPending || loading) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-emerald-600 font-semibold text-lg">Loading your food inventory...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  // Filter and search items
  const filteredItems = items.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.category && item.category.toLowerCase().includes(searchQuery.toLowerCase()));
    
    const matchesFilter = filterStatus === "all" || item.status === filterStatus;
    
    return matchesSearch && matchesFilter;
  });

  // Categorize items
  const expiringItems = items.filter((item) => item.status === "near_expiry");
  const expiredItems = items.filter((item) => item.status === "expired");
  const freshItems = items.filter((item) => item.status === "fresh");

  return (
    <div className="min-h-screen gradient-bg">
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Welcome Section */}
        <div className="mb-8 bg-gradient-to-r from-emerald-500 via-green-500 to-teal-500 rounded-2xl shadow-2xl p-8 text-white animate-slide-in">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">Welcome back, {user.google_user_data?.given_name || 'there'}! 👋</h1>
              <p className="text-emerald-50 text-lg">Your food waste prevention dashboard</p>
            </div>
            <button
              onClick={() => navigate("/add-food")}
              className="bg-white text-emerald-600 px-6 py-3 rounded-xl font-bold shadow-lg hover:shadow-2xl transform hover:scale-105 transition-all flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Add Food Item
            </button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 stagger-animation">
          <StatsCard
            title="Total Items"
            value={items.length}
            icon={Package}
            color="blue"
          />
          <StatsCard
            title="Expiring Soon"
            value={expiringItems.length}
            icon={AlertTriangle}
            color="yellow"
          />
          <StatsCard
            title="Fresh Items"
            value={freshItems.length}
            icon={CheckCircle}
            color="green"
          />
        </div>

        {/* Search and Filter */}
        <div className="card p-6 mb-8 bg-gradient-to-r from-white to-emerald-50 animate-fade-in">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-emerald-500 w-5 h-5" />
              <input
                type="text"
                placeholder="Search by name or category..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12 border-2 border-emerald-200 focus:border-emerald-500"
              />
            </div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="input-field md:w-56 border-2 border-emerald-200 focus:border-emerald-500 font-semibold"
            >
              <option value="all">🔍 All Status</option>
              <option value="fresh">✓ Fresh</option>
              <option value="near_expiry">⚠ Expiring Soon</option>
              <option value="expired">✕ Expired</option>
            </select>
          </div>
        </div>

        {/* Expiring Soon Section */}
        {expiringItems.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6 bg-gradient-to-r from-yellow-50 to-orange-50 p-4 rounded-xl border-2 border-yellow-300">
              <div className="bg-yellow-400 p-3 rounded-full animate-pulse">
                <AlertTriangle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Expiring Soon - Consume First!</h2>
                <p className="text-yellow-700 font-medium">These items need your attention</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
              {expiringItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onDelete={() => deleteItem(item.id)}
                  onUpdate={updateItem}
                />
              ))}
            </div>
          </div>
        )}

        {/* Expired Items Section */}
        {expiredItems.length > 0 && (
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-6 bg-gradient-to-r from-red-50 to-pink-50 p-4 rounded-xl border-2 border-red-300">
              <div className="bg-red-500 p-3 rounded-full">
                <Package className="w-7 h-7 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-800">Expired Items</h2>
                <p className="text-red-700 font-medium">Please review and remove</p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
              {expiredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onDelete={() => deleteItem(item.id)}
                  onUpdate={updateItem}
                />
              ))}
            </div>
          </div>
        )}

        {/* All Items Section */}
        <div>
          <div className="flex items-center gap-3 mb-6">
            <div className="bg-gradient-to-r from-emerald-400 to-green-500 p-3 rounded-full shadow-lg">
              <Sparkles className="w-7 h-7 text-white" />
            </div>
            <h2 className="text-2xl font-bold text-gray-800">
              {filterStatus !== "all" || searchQuery ? "Search Results" : "All Items"}
            </h2>
          </div>
          
          {filteredItems.length === 0 ? (
            <div className="card p-16 text-center bg-gradient-to-br from-white to-emerald-50">
              <div className="bg-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                <Package className="w-12 h-12 text-emerald-500" />
              </div>
              <h3 className="text-2xl font-bold text-gray-800 mb-3">No items found</h3>
              <p className="text-gray-600 text-lg mb-6">
                {searchQuery || filterStatus !== "all"
                  ? "Try adjusting your search or filters"
                  : "Your inventory is empty. Start tracking your food!"}
              </p>
              {!searchQuery && filterStatus === "all" && (
                <button
                  onClick={() => navigate("/add-food")}
                  className="btn-primary inline-flex items-center gap-2"
                >
                  <Plus className="w-5 h-5" />
                  Add Your First Item
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-animation">
              {filteredItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  onDelete={() => deleteItem(item.id)}
                  onUpdate={updateItem}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
