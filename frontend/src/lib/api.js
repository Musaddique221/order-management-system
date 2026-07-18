const API_BASE_URL = "https://order-management-system-c2dc.onrender.com";
// const API_BASE_URL = "http://localhost:5000";

export async function createOrder(orderData) {
  const res = await fetch(`${API_BASE_URL}/orders`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(orderData),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to create order");
  }

  return data;
}

export async function getOrders({ store_id, page = 1, limit = 10 }) {
  const params = new URLSearchParams({ store_id, page, limit });
  const res = await fetch(`${API_BASE_URL}/orders?${params}`);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch orders");
  }

  return data;
}

export async function updateOrderStatus(id, status) {
  const res = await fetch(`${API_BASE_URL}/orders/${id}/status`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to update status");
  }

  return data;
}

export async function getOrderById(id) {
  const res = await fetch(`${API_BASE_URL}/orders/${id}`);
  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.message || "Failed to fetch order");
  }

  return data;
}