import { useState } from 'react'
import {
  Search,
  Plus,
  Pencil,
  Trash2,
  Package,
} from 'lucide-react'

export default function ProductTable({
  products,
  onAdd,
  onEdit,
  onDelete,
}) {
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('All')

  const categories = [
    'All',
    ...new Set(products.map((product) => product.category)),
  ]

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.name.toLowerCase().includes(search.toLowerCase())

    const matchesCategory =
      category === 'All' || product.category === category

    return matchesSearch && matchesCategory
  })

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Product Inventory
          </h2>
          <p className="mt-1 text-sm text-slate-400">
            Manage your products and stock
          </p>
        </div>

        <button
          onClick={onAdd}
          className="flex items-center justify-center gap-2 rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white hover:bg-violet-700"
        >
          <Plus size={18} />
          Add Product
        </button>
      </div>

      <div className="my-6 flex flex-col gap-3 sm:flex-row">
        <div className="flex flex-1 items-center gap-3 rounded-xl border border-slate-200 px-4 py-3">
          <Search size={18} className="text-slate-400" />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="w-full text-sm outline-none"
            aria-label="Search products"
          />
        </div>

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-600 outline-none"
          aria-label="Filter category"
        >
          {categories.map((item) => (
            <option key={item}>{item}</option>
          ))}
        </select>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[680px] text-left">
          <thead>
            <tr className="border-b border-slate-100 text-xs text-slate-400">
              <th className="pb-4">PRODUCT</th>
              <th className="pb-4">CATEGORY</th>
              <th className="pb-4">PRICE</th>
              <th className="pb-4">STOCK</th>
              <th className="pb-4">STATUS</th>
              <th className="pb-4">ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b border-slate-50 text-sm">
                <td className="py-5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-50 text-violet-600">
                      <Package size={19} />
                    </div>
                    <span className="font-semibold text-slate-800">
                      {product.name}
                    </span>
                  </div>
                </td>

                <td className="py-5 text-slate-500">{product.category}</td>

                <td className="py-5 font-semibold text-slate-800">
                  ${product.price.toFixed(2)}
                </td>

                <td className="py-5 text-slate-600">{product.stock}</td>

                <td className="py-5">
                  <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                    product.status === 'Active'
                      ? 'bg-emerald-50 text-emerald-700'
                      : 'bg-red-50 text-red-700'
                  }`}>
                    {product.status}
                  </span>
                </td>

                <td className="py-5">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onEdit(product)}
                      aria-label={`Edit ${product.name}`}
                      className="rounded-lg bg-blue-50 p-2 text-blue-600 hover:bg-blue-100"
                    >
                      <Pencil size={16} />
                    </button>

                    <button
                      onClick={() => onDelete(product.id)}
                      aria-label={`Delete ${product.name}`}
                      className="rounded-lg bg-red-50 p-2 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {filteredProducts.length === 0 && (
          <div className="py-12 text-center">
            <Package className="mx-auto text-slate-300" size={36} />
            <p className="mt-3 font-semibold text-slate-600">
              No products found
            </p>
            <p className="mt-1 text-sm text-slate-400">
              Try another search or category.
            </p>
          </div>
        )}
      </div>

      <p className="mt-5 text-xs text-slate-400">
        Showing {filteredProducts.length} of {products.length} products
      </p>

    </section>
  )
}