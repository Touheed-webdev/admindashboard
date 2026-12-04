import {
  Menu,
  Search,
  Bell,
  Sun,
  Moon,
  ChevronDown,
} from 'lucide-react'

export default function Topbar({
  activePage,
  setOpen,
  dark,
  setDark,
}) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-4 backdrop-blur-lg sm:px-7">

      <div className="flex items-center gap-3">
        <button
          onClick={() => setOpen(true)}
          className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Open menu"
        >
          <Menu size={22} />
        </button>

        <div>
          <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
            {activePage}
          </h1>
          <p className="hidden text-xs text-slate-400 sm:block">
            Welcome back, Admin
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">

        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 sm:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="search"
            placeholder="Search..."
            className="w-28 bg-transparent text-sm outline-none lg:w-40"
            aria-label="Search"
          />
        </div>

        <button
          onClick={() => setDark(!dark)}
          className="rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-100"
          aria-label="Toggle dark mode"
        >
          {dark ? <Sun size={19} /> : <Moon size={19} />}
        </button>

        <button
          className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-100"
          aria-label="Notifications"
        >
          <Bell size={19} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
        </button>

        <button className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
            TA
          </div>
          <span className="hidden text-sm font-semibold text-slate-700 sm:block">
            Admin
          </span>
          <ChevronDown size={15} className="hidden text-slate-400 sm:block" />
        </button>

      </div>
    </header>
  )
}