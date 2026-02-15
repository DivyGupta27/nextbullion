import { connectDB } from '@/lib/db';
import Order from '@/lib/models/order';

export default async function OrdersPage() {
  await connectDB();

  const orders = await Order.find().sort({ createdAt: -1 }).lean();

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Orders</h1>
      <div className="overflow-x-auto bg-white rounded-md border">
        <table className="w-full table-auto">
          <thead>
            <tr className="text-left">
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Items</th>
              <th className="p-3">Total</th>
              <th className="p-3">Status</th>
              <th className="p-3">Created</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o: any) => (
              <tr key={o._id} className="border-t">
                <td className="p-3">{o._id}</td>
                <td className="p-3">{o.email}</td>
                <td className="p-3">{o.items?.length || 0}</td>
                <td className="p-3">₹{o.total.toFixed(2)}</td>
                <td className="p-3">{o.paymentStatus}</td>
                <td className="p-3">{new Date(o.createdAt).toLocaleString()}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
