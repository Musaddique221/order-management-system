import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen gap-4">
      <h1 className="text-3xl font-bold">Order Management System</h1>
      <div className="flex gap-4">
        <Link href="/orders/create" className="bg-blue-600 text-white px-4 py-2 rounded">
          Create Order
        </Link>
        <Link href="/orders" className="border px-4 py-2 rounded">
          View Orders
        </Link>
      </div>
    </div>
  );
}