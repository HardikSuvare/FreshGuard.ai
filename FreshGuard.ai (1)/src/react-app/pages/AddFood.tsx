import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAuth } from "@getmocha/users-service/react";
import Navigation from "@/react-app/components/Navigation";
import AddFoodForm from "@/react-app/components/AddFoodForm";
import { useFoodItems } from "@/react-app/hooks/useFoodItems";
import { ArrowLeft, Sparkles } from "lucide-react";

export default function AddFoodPage() {
  const { user, isPending } = useAuth();
  const navigate = useNavigate();
  const { addItem } = useFoodItems();
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isPending && !user) {
      navigate("/");
    }
  }, [user, isPending, navigate]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center gradient-bg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-emerald-500 border-t-transparent mx-auto mb-4"></div>
          <p className="text-emerald-600 font-semibold text-lg">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const handleSubmit = async (data: any) => {
    setIsSubmitting(true);
    try {
      await addItem(data);
      navigate("/dashboard");
    } catch (error) {
      console.error("Failed to add item:", error);
      alert("Failed to add item. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen gradient-bg">
      <Navigation />

      <div className="container mx-auto px-4 py-8 max-w-3xl">
        <button
          onClick={() => navigate("/dashboard")}
          className="flex items-center gap-2 text-emerald-600 hover:text-emerald-700 mb-6 font-semibold text-lg group"
        >
          <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" />
          Back to Dashboard
        </button>

        <div className="card p-8 md:p-12 shadow-2xl bg-gradient-to-br from-white to-emerald-50 animate-slide-up">
          <div className="flex items-center gap-3 mb-3">
            <div className="bg-gradient-to-r from-emerald-400 to-green-500 p-3 rounded-xl shadow-lg">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
              Add Food Item
            </h1>
          </div>
          
          <p className="text-gray-600 mb-8 text-lg">
            Track your food inventory to reduce waste and save money 🌱
          </p>

          <AddFoodForm onSubmit={handleSubmit} isSubmitting={isSubmitting} />
        </div>

        {/* Tips Section */}
        <div className="mt-8 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-8 border-2 border-blue-200 animate-fade-in">
          <h3 className="text-xl font-bold text-gray-800 mb-4">💡 Pro Tips</h3>
          <ul className="space-y-2 text-gray-700">
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>Add a photo to easily identify items at a glance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>Set expiry dates to get timely alerts before food spoils</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-emerald-500 font-bold">✓</span>
              <span>Use categories to organize your inventory effectively</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
