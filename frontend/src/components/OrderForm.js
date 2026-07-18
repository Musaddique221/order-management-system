"use client";

import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import { createOrder } from "@/lib/api";

export default function OrderForm() {
  const [storeId, setStoreId] = useState("");
  const [items, setItems] = useState([{ item_id: "", qty: 1 }]);
  const [totalAmount, setTotalAmount] = useState("");

  const mutation = useMutation({
    mutationFn: createOrder,
    onSuccess: () => {
      setStoreId("");
      setItems([{ item_id: "", qty: 1 }]);
      setTotalAmount("");
    },
  });

  const handleItemChange = (index, field, value) => {
    const updated = [...items];
    updated[index][field] = value;
    setItems(updated);
  };

  const addItem = () => {
    setItems([...items, { item_id: "", qty: 1 }]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    mutation.mutate({
      store_id: storeId,
      items: items.map((i) => ({ ...i, qty: Number(i.qty) })),
      total_amount: Number(totalAmount),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 max-w-md">
      <input
        type="text"
        placeholder="Store ID"
        value={storeId}
        onChange={(e) => setStoreId(e.target.value)}
        className="border p-2 rounded"
        required
      />

      {items.map((item, index) => (
        <div key={index} className="flex gap-2">
          <input
            type="text"
            placeholder="Item ID"
            value={item.item_id}
            onChange={(e) => handleItemChange(index, "item_id", e.target.value)}
            className="border p-2 rounded flex-1"
            required
          />
          <input
            type="number"
            placeholder="Qty"
            value={item.qty}
            onChange={(e) => handleItemChange(index, "qty", e.target.value)}
            className="border p-2 rounded w-20"
            min="1"
            required
          />
        </div>
      ))}

      <button type="button" onClick={addItem} className="text-blue-600 text-sm text-left">
        + Add Item
      </button>

      <input
        type="number"
        placeholder="Total Amount"
        value={totalAmount}
        onChange={(e) => setTotalAmount(e.target.value)}
        className="border p-2 rounded"
        required
      />

      <button
        type="submit"
        disabled={mutation.isPending}
        className="bg-blue-600 text-white p-2 rounded disabled:opacity-50"
      >
        {mutation.isPending ? "Creating..." : "Create Order"}
      </button>

      {mutation.isError && (
        <p className="text-red-600 text-sm">{mutation.error.message}</p>
      )}

      {mutation.isSuccess && (
        <p className="text-green-600 text-sm">Order created successfully!</p>
      )}
    </form>
  );
}