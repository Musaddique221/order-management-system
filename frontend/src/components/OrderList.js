"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { getOrders } from "@/lib/api";
import Link from "next/link";

export default function OrderList() {
  const [storeId, setStoreId] = useState("");
  const [page, setPage] = useState(1);
  const limit = 5;

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["orders", storeId, page], 
    queryFn: () => getOrders({ store_id: storeId, page, limit }),
    enabled: !!storeId, 
  });

  return (
    <div className="max-w-2xl">
      <input
        type="text"
        placeholder="Enter Store ID to filter"
        value={storeId}
        onChange={(e) => {
          setStoreId(e.target.value);
          setPage(1); 
        }}
        className="border p-2 rounded w-full mb-4"
      />

      {!storeId && <p className="text-gray-500">Enter Store ID to see orders</p>}

      {isLoading && <p>Loading orders...</p>}

      {isError && <p className="text-red-600">{error.message}</p>}

      {data && (
        <>
          <div className="flex flex-col gap-3">
            {data.data.map((order) => (
              <Link
                key={order._id}
                href={`/orders/${order._id}`}
                className="border p-3 rounded hover:bg-gray-50"
              >
                <div className="flex justify-between">
                  <span className="font-medium">Order #{order._id.slice(-6)}</span>
                  <span className="text-sm px-2 py-1 bg-gray-200 rounded">
                    {order.status}
                  </span>
                </div>
                <div className="text-sm text-gray-600 mt-1">
                  Total: ₹{order.total_amount} | Items: {order.items.length}
                </div>
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-4 mt-4">
            <button
              onClick={() => setPage((p) => Math.max(p - 1, 1))}
              disabled={page === 1}
              className="border px-3 py-1 rounded disabled:opacity-50"
            >
              Previous
            </button>
            <span>
              Page {data.pagination.page} of {data.pagination.totalPages}
            </span>
            <button
              onClick={() => setPage((p) => p + 1)}
              disabled={page >= data.pagination.totalPages}
              className="border px-3 py-1 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}