export interface UserProfile {
  id: number;
  user_id: string;
  household_name: string | null;
  created_at: string;
  updated_at: string;
}

export interface FoodItem {
  id: number;
  user_id: string;
  name: string;
  category: string | null;
  expiry_date: string | null;
  purchase_date: string | null;
  quantity: string | null;
  status: "fresh" | "near_expiry" | "expired" | null;
  notes: string | null;
  image_key: string | null;
  created_at: string;
  updated_at: string;
}

export type FoodCategory = 
  | "Fruits"
  | "Vegetables"
  | "Dairy"
  | "Meat"
  | "Grains"
  | "Beverages"
  | "Snacks"
  | "Condiments"
  | "Other";
