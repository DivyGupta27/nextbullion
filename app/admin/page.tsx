import { connectDB } from '@/lib/db';
import Order from '@/lib/models/order';

export default async function DashboardPage() {
  await connectDB();

  const totalOrders = await Order.countDocuments();
  const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5).lean();
  const revenueAgg = await Order.aggregate([{ $group: { _id: null, total: { $sum: "$total" } } }]);
  const totalRevenue = (revenueAgg[0]?.total || 0) as number;

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-2xl font-semibold mb-4">Admin Dashboard</h1>
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-white p-4 rounded border"> <div className="text-sm text-gray-500">Total Orders</div><div className="text-xl font-bold">{totalOrders}</div></div>
        <div className="bg-white p-4 rounded border"> <div className="text-sm text-gray-500">Total Revenue</div><div className="text-xl font-bold">₹{totalRevenue.toFixed(2)}</div></div>
        <div className="bg-white p-4 rounded border"> <div className="text-sm text-gray-500">Recent Orders</div><div className="text-xl font-bold">{recentOrders.length}</div></div>
      </div>

      <div className="bg-white p-4 rounded border">
        <h2 className="font-semibold mb-2">Recent Orders</h2>
        <ul className="space-y-2">
          {recentOrders.map((o: any) => (
            <li key={o._id} className="flex justify-between">
              <span>{o.email} — ₹{o.total.toFixed(2)}</span>
              <span className="text-sm text-gray-500">{new Date(o.createdAt).toLocaleString()}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
