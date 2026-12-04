import {
  DollarSign,
  ShoppingBag,
  Users,
  Package,
  TrendingUp,
} from 'lucide-react'

const statistics = [
  {
    title: 'Total Revenue',
    value: '$24,680',
    growth: '+12.5%',
    icon: DollarSign,
    color: 'bg-violet-100 text-violet-600',
  },
  {
    title: 'Total Orders',
    value: '1,248',
    growth: '+8.2%',
    icon: ShoppingBag,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    title: 'Total Customers',
    value: '856',
    growth: '+5.4%',
    icon: Users,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    title: 'Total Products',
    value: '342',
    growth: '+3.7%',
    icon: Package,
    color: 'bg-orange-100 text-orange-600',
  },
]

export default function StatCard() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
      {statistics.map((item) => {
        const Icon = item.icon

        return (
          <article
            key={item.title}
            className="rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500">
                {item.title}
              </span>

              <div className={`rounded-xl p-3 ${item.color}`}>
                <Icon size={21} />
              </div>
            </div>

            <h2 className="mt-5 text-2xl font-black text-slate-900">
              {item.value}
            </h2>

            <div className="mt-3 flex items-center gap-2 text-xs">
              <span className="flex items-center font-bold text-emerald-600">
                <TrendingUp size={14} />
                {item.growth}
              </span>
              <span className="text-slate-400">vs last month</span>
            </div>
          </article>
        )
      })}
    </div>
  )
}