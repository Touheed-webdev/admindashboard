import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  X,
  Zap,
} from 'lucide-react'

const menuItems = [
  { name: 'Dashboard', icon: LayoutDashboard },
  { name: 'Products', icon: Package },
  { name: 'Orders', icon: ShoppingCart },
  { name: 'Customers', icon: Users },
  { name: 'Analytics', icon: BarChart3 },
  { name: 'Settings', icon: Settings },
]

export default function Sidebar({
  activePage,
  setActivePage,
  open,
  setOpen,
}) {
  return (
    <>
      {open && (
        <button
          aria-label="Close menu overlay"
          onClick={() => setOpen(false)}
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
        />
      )}

      <aside className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 lg:translate-x-0 ${
        open ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex h-20 items-center justify-between border-b border-slate-100 px-6">
          <div className="flex items-center gap-3">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-600 text-white">
              <Zap size={22} fill="currentColor" />
            </span>
            <span className="text-xl font-black text-slate-900">
              Nova<span className="text-violet-600">Admin</span>
            </span>
          </div>

          <button
            onClick={() => setOpen(false)}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden"
            aria-label="Close sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="px-5 pt-8">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-slate-400">
            Main Menu
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon
              const active = activePage === item.name

              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActivePage(item.name)
                    setOpen(false)
                  }}
                  className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? 'bg-violet-600 text-white shadow-lg shadow-violet-200'
                      : 'text-slate-500 hover:bg-violet-50 hover:text-violet-700'
                  }`}
                >
                  <Icon size={19} />
                  {item.name}
                </button>
              )
            })}
          </nav>
        </div>

        <div className="mt-auto p-5">
          <div className="rounded-2xl bg-violet-50 p-4">
            <p className="font-bold text-violet-900">Need help?</p>
            <p className="mt-2 text-xs leading-5 text-violet-700">
              Manage your workspace with ease.
            </p>
            <button className="mt-4 w-full rounded-lg bg-violet-600 py-2.5 text-xs font-bold text-white">
              Help Center
            </button>
          </div>

          <p className="mt-5 text-center text-xs text-slate-400">
            NovaAdmin v1.0
          </p>
        </div>
      </aside>
    </>
  )
}