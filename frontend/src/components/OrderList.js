"use client";

import { useState,useEffect  } from "react";
import { useQuery,useQueryClient  } from "@tanstack/react-query";
import { getOrders } from "@/lib/api";
import { socket } from "@/lib/socket";
import Link from "next/link";

export default function OrderList() {
  const [storeId, setStoreId] = useState("");
  const [inputValue, setInputValue] = useState("");
  const [page, setPage] = useState(1);
  const limit = 5;
  const queryClient = useQueryClient();

  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["orders", storeId, page], 
    queryFn: () => getOrders({ store_id: storeId, page, limit }),
    enabled: !!storeId, 
  });

  useEffect(() => {
    if (!storeId) return;

    socket.connect();
    socket.emit("join_store", storeId);

    const handleNewOrder = () => {
      queryClient.invalidateQueries({ queryKey: ["orders", storeId] });
    };

    const handleStatusUpdate = () => {
      queryClient.invalidateQueries({ queryKey: ["orders", storeId] });
    };

    socket.on("new_order", handleNewOrder);
    socket.on("order_status_updated", handleStatusUpdate);

    return () => {
      socket.off("new_order", handleNewOrder);
      socket.off("order_status_updated", handleStatusUpdate);
      socket.disconnect();
    };
  }, [storeId, queryClient]);

  const handleSearch = () => {
  setStoreId(inputValue);
  setPage(1);
};

  return (
    <div className="max-w-2xl">
     <div className="flex gap-2 mb-4">
  <input
    type="text"
    placeholder="Enter Store ID"
    value={inputValue}
    onChange={(e) => setInputValue(e.target.value)}
    onKeyDown={(e) => e.key === "Enter" && handleSearch()}
    className="border p-2 rounded flex-1"
  />
  <button onClick={handleSearch} className="bg-blue-600 text-white px-4 rounded">
    Search
  </button>
</div>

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