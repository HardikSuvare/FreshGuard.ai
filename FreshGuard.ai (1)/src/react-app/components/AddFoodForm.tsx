import { useState, useRef } from "react";
import { FoodCategory } from "@/shared/types";
import { Package, Upload, X, Image as ImageIcon } from "lucide-react";

interface AddFoodFormProps {
  onSubmit: (data: any) => Promise<void>;
  isSubmitting: boolean;
}

const categories: FoodCategory[] = [
  "Fruits",
  "Vegetables",
  "Dairy",
  "Meat",
  "Grains",
  "Beverages",
  "Snacks",
  "Condiments",
  "Other",
];

export default function AddFoodForm({ onSubmit, isSubmitting }: AddFoodFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    category: "",
    expiry_date: "",
    purchase_date: "",
    quantity: "",
    notes: "",
  });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        alert("Image size must be less than 5MB");
        return;
      }
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImageFile(null);
    setImagePreview(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name.trim()) {
      alert("Please enter an item name");
      return;
    }

    let imageKey = null;

    // Upload image if present
    if (imageFile) {
      setUploadingImage(true);
      try {
        const formDataUpload = new FormData();
        formDataUpload.append("image", imageFile);

        const response = await fetch("/api/upload-image", {
          method: "POST",
          body: formDataUpload,
        });

        if (response.ok) {
          const data = await response.json();
          imageKey = data.key;
        } else {
          throw new Error("Failed to upload image");
        }
      } catch (error) {
        console.error("Image upload failed:", error);
        alert("Failed to upload image. Please try again.");
        setUploadingImage(false);
        return;
      }
      setUploadingImage(false);
    }

    await onSubmit({
      ...formData,
      category: formData.category || null,
      expiry_date: formData.expiry_date || null,
      purchase_date: formData.purchase_date || null,
      quantity: formData.quantity || null,
      notes: formData.notes || null,
      image_key: imageKey,
    });
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Image Upload */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Food Image
        </label>
        
        {imagePreview ? (
          <div className="relative">
            <img
              src={imagePreview}
              alt="Preview"
              className="w-full h-64 object-cover rounded-xl border-2 border-emerald-200 shadow-lg"
            />
            <button
              type="button"
              onClick={removeImage}
              className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 shadow-lg transition-all"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        ) : (
          <div
            onClick={() => fileInputRef.current?.click()}
            className="border-2 border-dashed border-emerald-300 rounded-xl p-8 text-center cursor-pointer hover:border-emerald-500 hover:bg-emerald-50 transition-all group"
          >
            <div className="flex flex-col items-center gap-3">
              <div className="bg-emerald-100 p-4 rounded-full group-hover:bg-emerald-200 transition-all">
                <ImageIcon className="w-8 h-8 text-emerald-600" />
              </div>
              <div>
                <p className="text-gray-700 font-semibold mb-1">Click to upload food image</p>
                <p className="text-sm text-gray-500">PNG, JPG up to 5MB</p>
              </div>
            </div>
          </div>
        )}
        
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="hidden"
        />
      </div>

      {/* Item Name */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">
          Item Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          className="input-field"
          placeholder="e.g., Milk, Apples, Chicken Breast"
          required
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Category</label>
        <div className="relative">
          <Package className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input-field pl-10"
          >
            <option value="">Select a category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Dates Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Expiry Date
          </label>
          <input
            type="date"
            name="expiry_date"
            value={formData.expiry_date}
            onChange={handleChange}
            className="input-field"
          />
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Purchase Date
          </label>
          <input
            type="date"
            name="purchase_date"
            value={formData.purchase_date}
            onChange={handleChange}
            className="input-field"
          />
        </div>
      </div>

      {/* Quantity */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Quantity</label>
        <input
          type="text"
          name="quantity"
          value={formData.quantity}
          onChange={handleChange}
          className="input-field"
          placeholder="e.g., 1 gallon, 2 lbs, 5 pieces"
        />
      </div>

      {/* Notes */}
      <div>
        <label className="block text-sm font-semibold text-gray-700 mb-2">Notes</label>
        <textarea
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          className="input-field"
          rows={3}
          placeholder="Any additional information..."
        />
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting || uploadingImage}
        className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed text-lg py-4"
      >
        {uploadingImage ? (
          "Uploading Image..."
        ) : isSubmitting ? (
          "Adding Item..."
        ) : (
          <>
            <Upload className="w-5 h-5 inline mr-2" />
            Add Food Item
          </>
        )}
      </button>
    </form>
  );
}
