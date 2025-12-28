import { useState } from "react";
import { FoodItem } from "@/shared/types";
import { Calendar, Package, Trash2, Edit2, Check, X } from "lucide-react";

interface FoodCardProps {
  item: FoodItem;
  onDelete: () => void;
  onUpdate: (id: number, data: Partial<FoodItem>) => Promise<void>;
}

export default function FoodCard({ item, onDelete, onUpdate }: FoodCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState({
    name: item.name,
    category: item.category || "",
    quantity: item.quantity || "",
    expiry_date: item.expiry_date || "",
    notes: item.notes || "",
  });

  const getStatusBadge = (status: string | null) => {
    switch (status) {
      case "fresh":
        return <span className="status-badge bg-gradient-to-r from-green-400 to-emerald-500 text-white shadow-md">✓ Fresh</span>;
      case "near_expiry":
        return <span className="status-badge bg-gradient-to-r from-yellow-400 to-orange-500 text-white shadow-md">⚠ Expiring Soon</span>;
      case "expired":
        return <span className="status-badge bg-gradient-to-r from-red-400 to-pink-500 text-white shadow-md">✕ Expired</span>;
      default:
        return <span className="status-badge bg-gray-100 text-gray-800">Unknown</span>;
    }
  };

  const getDaysUntilExpiry = () => {
    if (!item.expiry_date) return null;
    const expiry = new Date(item.expiry_date);
    const today = new Date();
    const days = Math.ceil((expiry.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    return days;
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "Not set";
    const date = new Date(dateString);
    return date.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });
  };

  const handleSave = async () => {
    try {
      await onUpdate(item.id, editData);
      setIsEditing(false);
    } catch (error) {
      console.error("Failed to update item:", error);
      alert("Failed to update item. Please try again.");
    }
  };

  const handleCancel = () => {
    setEditData({
      name: item.name,
      category: item.category || "",
      quantity: item.quantity || "",
      expiry_date: item.expiry_date || "",
      notes: item.notes || "",
    });
    setIsEditing(false);
  };

  const daysUntilExpiry = getDaysUntilExpiry();

  return (
    <div className="card overflow-hidden hover:scale-[1.02] transition-all duration-300 animate-fade-in">
      {/* Image Section */}
      {item.image_key && (
        <div className="relative h-48 bg-gradient-to-br from-emerald-100 to-green-100">
          <img
            src={`/api/images/${item.image_key}`}
            alt={item.name}
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="absolute top-2 left-2">
            {getStatusBadge(item.status)}
          </div>
        </div>
      )}

      <div className="p-6">
        {/* Status Badge for items without images */}
        {!item.image_key && (
          <div className="flex items-start justify-between mb-4">
            {getStatusBadge(item.status)}
            <div className="flex gap-2">
              {isEditing ? (
                <>
                  <button
                    onClick={handleSave}
                    className="p-1 text-green-600 hover:bg-green-50 rounded"
                    title="Save"
                  >
                    <Check className="w-5 h-5" />
                  </button>
                  <button
                    onClick={handleCancel}
                    className="p-1 text-gray-600 hover:bg-gray-50 rounded"
                    title="Cancel"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </>
              ) : (
                <>
                  <button
                    onClick={() => setIsEditing(true)}
                    className="p-1 text-gray-600 hover:bg-gray-50 rounded"
                    title="Edit"
                  >
                    <Edit2 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={onDelete}
                    className="p-1 text-red-600 hover:bg-red-50 rounded"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {/* Action buttons for items with images */}
        {item.image_key && !isEditing && (
          <div className="flex justify-end gap-2 mb-3">
            <button
              onClick={() => setIsEditing(true)}
              className="p-2 bg-white text-gray-600 hover:bg-gray-50 rounded-lg shadow-md transition-all"
              title="Edit"
            >
              <Edit2 className="w-4 h-4" />
            </button>
            <button
              onClick={onDelete}
              className="p-2 bg-white text-red-600 hover:bg-red-50 rounded-lg shadow-md transition-all"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        )}

        {isEditing ? (
          <div className="space-y-3">
            <input
              type="text"
              value={editData.name}
              onChange={(e) => setEditData({ ...editData, name: e.target.value })}
              className="input-field text-sm"
              placeholder="Item name"
            />
            <input
              type="text"
              value={editData.category}
              onChange={(e) => setEditData({ ...editData, category: e.target.value })}
              className="input-field text-sm"
              placeholder="Category"
            />
            <input
              type="text"
              value={editData.quantity}
              onChange={(e) => setEditData({ ...editData, quantity: e.target.value })}
              className="input-field text-sm"
              placeholder="Quantity"
            />
            <input
              type="date"
              value={editData.expiry_date}
              onChange={(e) => setEditData({ ...editData, expiry_date: e.target.value })}
              className="input-field text-sm"
            />
            <textarea
              value={editData.notes}
              onChange={(e) => setEditData({ ...editData, notes: e.target.value })}
              className="input-field text-sm"
              placeholder="Notes"
              rows={2}
            />
            <div className="flex gap-2 pt-2">
              <button
                onClick={handleSave}
                className="flex-1 bg-green-500 text-white py-2 rounded-lg hover:bg-green-600 transition-all"
              >
                Save
              </button>
              <button
                onClick={handleCancel}
                className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <>
            {/* Item Name */}
            <h3 className="text-xl font-bold text-gray-800 mb-2">{item.name}</h3>

            {/* Category */}
            {item.category && (
              <p className="text-sm text-emerald-600 mb-3 flex items-center gap-1 font-semibold">
                <Package className="w-4 h-4" />
                {item.category}
              </p>
            )}

            {/* Expiry Date */}
            <div className="bg-gradient-to-r from-emerald-50 to-green-50 rounded-lg p-3 mb-3">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" />
                <div className="flex-1">
                  <p className="text-sm text-gray-600">Expires: <span className="font-semibold text-gray-800">{formatDate(item.expiry_date)}</span></p>
                  {daysUntilExpiry !== null && (
                    <p
                      className={`text-xs font-bold mt-1 ${
                        daysUntilExpiry < 0
                          ? "text-red-600"
                          : daysUntilExpiry <= 5
                          ? "text-orange-600"
                          : "text-green-600"
                      }`}
                    >
                      {daysUntilExpiry < 0
                        ? `Expired ${Math.abs(daysUntilExpiry)} days ago`
                        : daysUntilExpiry === 0
                        ? "Expires today!"
                        : `${daysUntilExpiry} days remaining`}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Quantity */}
            {item.quantity && (
              <p className="text-sm text-gray-700 mb-2 bg-gray-50 rounded-lg px-3 py-2">
                <span className="font-semibold text-gray-800">Quantity:</span> {item.quantity}
              </p>
            )}

            {/* Notes */}
            {item.notes && (
              <p className="text-sm text-gray-600 bg-blue-50 p-3 rounded-lg mt-3 border-l-4 border-blue-400">
                {item.notes}
              </p>
            )}
          </>
        )}
      </div>
    </div>
  );
}
