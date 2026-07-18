import OrderForm from "@/components/OrderForm";

export default function CreateOrderPage() {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Create New Order</h1>
      <OrderForm />
    </div>
  );
}