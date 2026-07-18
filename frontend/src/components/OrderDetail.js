"use client";

import { useState, useEffect } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getOrderById, updateOrderStatus } from "@/lib/api";

const STATUS_OPTIONS = ["PLACED", "PREPARING", "COMPLETED"];

export default function OrderDetail({ orderId }) {
  const queryClient = useQueryClient();
  const [selectedStatus, setSelectedStatus] = useState("");

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderById(orderId),
  });

  // jab data aa jaye, dropdown ko current status pe set karo
  useEffect(() => {
    if (data?.data?.status) {
      setSelectedStatus(data.data.status);
    }
  }, [data]);

  const mutation = useMutation({
    mutationFn: (status) => updateOrderStatus(orderId, status),
    onSuccess: () => {
      // is order ka cache aur list ka cache dono invalidate karo
      queryClient.invalidateQueries({ queryKey: ["order", orderId] });
      queryClient.invalidateQueries({ queryKey: ["orders"] });
    },
  });

  if (isLoading) return <p>Loading order...</p>;
  if (isError) return <p className="text-red-600">{error.message}</p>;

  const order = data.data;

  return (
    <div className="max-w-md border rounded p-4">
      <p><span className="font-medium">Order ID:</span> {order._id}</p>
      <p><span className="font-medium">Store ID:</span> {order.store_id}</p>
      <p><span className="font-medium">Total Amount:</span> ₹{order.total_amount}</p>

      <div className="mt-2">
        <span className="font-medium">Items:</span>
        <ul className="list-disc ml-5">
          {order.items.map((item) => (
            <li key={item._id}>{item.item_id} — Qty: {item.qty}</li>
          ))}
        </ul>
      </div>

      <div className="mt-4 flex items-center gap-2">
        <select
          value={selectedStatus}
          onChange={(e) => setSelectedStatus(e.target.value)}
          className="border p-2 rounded"
        >
          {STATUS_OPTIONS.map((status) => (
            <option key={status} value={status}>{status}</option>
          ))}
        </select>

        <button
          onClick={() => mutation.mutate(selectedStatus)}
          disabled={mutation.isPending || selectedStatus === order.status}
          className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          {mutation.isPending ? "Updating..." : "Update Status"}
        </button>
      </div>

      {mutation.isSuccess && (
        <p className="text-green-600 text-sm mt-2">Status updated!</p>
      )}
      {mutation.isError && (
        <p className="text-red-600 text-sm mt-2">{mutation.error.message}</p>
      )}
    </div>
  );
}