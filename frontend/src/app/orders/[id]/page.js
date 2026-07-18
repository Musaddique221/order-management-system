import OrderDetail from "@/components/OrderDetail";

export default async function OrderDetailPage({ params }) {
  const { id } =await params;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Order Details</h1>
      <OrderDetail orderId={id} />
    </div>
  );
}