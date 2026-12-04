const orders = [
  {
    id: '#ORD-1024',
    customer: 'Ahmed Ali',
    product: 'Wireless Headphones',
    amount: '$89.00',
    status: 'Completed',
  },
  {
    id: '#ORD-1025',
    customer: 'Sara Khan',
    product: 'Smart Watch',
    amount: '$120.00',
    status: 'Pending',
  },
  {
    id: '#ORD-1026',
    customer: 'Bilal Ahmed',
    product: 'Running Shoes',
    amount: '$65.00',
    status: 'Completed',
  },
  {
    id: '#ORD-1027',
    customer: 'Ayesha Noor',
    product: 'Office Chair',
    amount: '$175.00',
    status: 'Cancelled',
  },
]

export default function RecentOrders() {
  const statusColors = {
    Completed: 'bg-emerald-50 text-emerald-700',
    Pending: 'bg-amber-50 text-amber-700',
    Cancelled: 'bg-red-50 text-red-700',
  }

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

      <div className="mb-6 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-slate-900">Recent Orders</h2>
          <p className="mt-1 text-xs text-slate-400">
            Latest customer transactions
          </p>
        </div>

        <button className="text-sm font-semibold text-violet-600">
          View All
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[600px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-400">
              <th className="pb-4 font-semibold">Order ID</th>
              <th className="pb-4 font-semibold">Customer</th>
              <th className="pb-4 font-semibold">Product</th>
              <th className="pb-4 font-semibold">Amount</th>
              <th className="pb-4 font-semibold">Status</th>
            </tr>
          </thead>

          <tbody>
            {orders.map((order) => (
              <tr key={order.id} className="border-b border-slate-50 text-sm">
                <td className="py-4 font-semibold text-violet-600">{order.id}</td>
                <td className="py-4 font-medium text-slate-700">{order.customer}</td>
                <td className="py-4 text-slate-500">{order.product}</td>
                <td className="py-4 font-semibold text-slate-800">{order.amount}</td>
                <td className="py-4">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusColors[order.status]}`}>
                    {order.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

    </section>
  )
}