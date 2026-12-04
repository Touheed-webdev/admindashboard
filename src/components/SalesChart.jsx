import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'

const salesData = [
  { month: 'Jan', sales: 4200 },
  { month: 'Feb', sales: 5800 },
  { month: 'Mar', sales: 4900 },
  { month: 'Apr', sales: 7200 },
  { month: 'May', sales: 6500 },
  { month: 'Jun', sales: 9100 },
  { month: 'Jul', sales: 8400 },
  { month: 'Aug', sales: 10500 },
  { month: 'Sep', sales: 9300 },
  { month: 'Oct', sales: 12000 },
  { month: 'Nov', sales: 10800 },
  { month: 'Dec', sales: 14500 },
]

export default function SalesChart() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

      <div className="mb-7 flex items-center justify-between">
        <div>
          <h2 className="font-bold text-slate-900">Sales Overview</h2>
          <p className="mt-1 text-xs text-slate-400">
            Monthly sales performance
          </p>
        </div>

        <select
          className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none"
          aria-label="Chart period"
        >
          <option>2026</option>
          <option>2025</option>
        </select>
      </div>

      <div className="h-72 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={salesData}>
            <defs>
              <linearGradient id="salesGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#7c3aed" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid stroke="#e2e8f0" strokeDasharray="4 4" vertical={false} />

            <XAxis
              dataKey="month"
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              tick={{ fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={45}
            />

            <Tooltip
              formatter={(value) => [`$${Number(value).toLocaleString()}`, 'Sales']}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
              }}
            />

            <Area
              type="monotone"
              dataKey="sales"
              stroke="#7c3aed"
              strokeWidth={3}
              fill="url(#salesGradient)"
              activeDot={{ r: 6 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </section>
  )
}