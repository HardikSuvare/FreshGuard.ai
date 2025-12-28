import { useState, useEffect } from "react";
import { FoodItem } from "@/shared/types";

export function useFoodItems() {
  const [items, setItems] = useState<FoodItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchItems = async () => {
    try {
      const response = await fetch("/api/food-items");
      if (response.ok) {
        const data = await response.json();
        setItems(data);
      }
    } catch (error) {
      console.error("Failed to fetch food items:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchItems();
  }, []);

  const addItem = async (data: Partial<FoodItem>) => {
    const response = await fetch("/api/food-items", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to add item");
    }

    const newItem = await response.json();
    setItems((prev) => [...prev, newItem]);
    return newItem;
  };

  const updateItem = async (id: number, data: Partial<FoodItem>) => {
    const response = await fetch(`/api/food-items/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });

    if (!response.ok) {
      throw new Error("Failed to update item");
    }

    const updatedItem = await response.json();
    setItems((prev) => prev.map((item) => (item.id === id ? updatedItem : item)));
    return updatedItem;
  };

  const deleteItem = async (id: number) => {
    const response = await fetch(`/api/food-items/${id}`, {
      method: "DELETE",
    });

    if (!response.ok) {
      throw new Error("Failed to delete item");
    }

    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  return {
    items,
    loading,
    addItem,
    updateItem,
    deleteItem,
    refetch: fetchItems,
  };
}
