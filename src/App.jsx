import { useState } from 'react'

import Sidebar from './components/Sidebar'
import Topbar from './components/Topbar'
import StatCard from './components/StatCard'
import SalesChart from './components/SalesChart'
import RecentOrders from './components/RecentOrders'
import ProductTable from './components/ProductTable'
import ProductModal from './components/ProductModal'

import { initialProducts } from './data/products'
import { Plus } from 'lucide-react'

function App() {
  const [activePage, setActivePage] = useState('Dashboard')
  const [products, setProducts] = useState(initialProducts)
  const [modalOpen, setModalOpen] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [dark, setDark] = useState(false)

  function handleAdd() {
    setEditingProduct(null)
    setModalOpen(true)
  }

  function handleEdit(product) {
    setEditingProduct(product)
    setModalOpen(true)
  }

  function handleSave(formData) {
    if (editingProduct) {
      setProducts((prev) =>
        prev.map((item) =>
          item.id === editingProduct.id
            ? { ...item, ...formData }
            : item
        )
      )
    } else {
      setProducts((prev) => [
        ...prev,
        {
          id: Date.now(),
          ...formData,
        },
      ])
    }

    setModalOpen(false)
    setEditingProduct(null)
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    )

    if (confirmed) {
      setProducts((prev) =>
        prev.filter((item) => item.id !== id)
      )
    }
  }

  return (
    <div className={dark ? 'dark admin-dark' : 'admin-light'}>
      <div className="min-h-screen bg-slate-50 text-slate-800 dark:bg-slate-950 dark:text-slate-100">

        <Sidebar
          activePage={activePage}
          setActivePage={setActivePage}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
        />

        <div className="min-h-screen lg:pl-64">

          <Topbar
            activePage={activePage}
            setOpen={setSidebarOpen}
            dark={dark}
            setDark={setDark}
          />

          <main className="mx-auto max-w-[1600px] space-y-7 p-4 sm:p-7">

            {activePage === 'Dashboard' && (
              <>
                <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div>
                    <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                      Dashboard Overview
                    </h2>
                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                      Here is what's happening with your store today.
                    </p>
                  </div>

                  <button
                    onClick={() => setActivePage('Products')}
                    className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700"
                  >
                    <Plus size={18} />
                    Manage Products
                  </button>
                </div>

                <StatCard />

                <SalesChart />

                <RecentOrders />
              </>
            )}

            {activePage === 'Products' && (
              <>
                <div>
                  <h2 className="text-2xl font-black text-slate-900 dark:text-white">
                    Products Management
                  </h2>
                  <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                    Add, edit, search, filter and manage your inventory.
                  </p>
                </div>

                <ProductTable
                  products={products}
                  onAdd={handleAdd}
                  onEdit={handleEdit}
                  onDelete={handleDelete}
                />
              </>
            )}

            {!['Dashboard', 'Products'].includes(activePage) && (
              <section className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                  {activePage}
                </h2>
                <p className="mt-3 text-sm text-slate-500">
                  This module is planned for the next development phase.
                </p>
                <button
                  onClick={() => setActivePage('Dashboard')}
                  className="mt-5 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white"
                >
                  Back to Dashboard
                </button>
              </section>
            )}

          </main>
        </div>

        {modalOpen && (
          <ProductModal
            key={editingProduct?.id ?? 'new-product'}
            product={editingProduct}
            onClose={() => setModalOpen(false)}
            onSave={handleSave}
          />
        )}

      </div>
    </div>
  )
}

export default App