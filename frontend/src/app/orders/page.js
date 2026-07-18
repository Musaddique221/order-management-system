import OrderList from "@/components/OrderList";

export default function OrdersPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Orders List</h1>
      <OrderList />
    </div>
  );
}