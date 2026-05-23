import { useState } from 'react'
import { CartProvider } from './context/CartContext'
import { useProducts } from './hooks/useProducts'
import Header from './components/Header'
import Hero from './components/Hero'
import FilterBar from './components/FilterBar'
import ProductGrid from './components/ProductGrid'
import ProductModal from './components/ProductModal'
import CartDrawer from './components/CartDrawer'

function Store() {
  const {
    products, categories, loading, error,
    search, setSearch,
    activeCategory, setActiveCategory,
    sortBy, setSortBy,
  } = useProducts()

  const [selectedProduct, setSelectedProduct] = useState(null)
  const [cartOpen, setCartOpen]               = useState(false)

  const resetFilters = () => {
    setSearch('')
    setActiveCategory('all')
    setSortBy('default')
  }

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Header */}
      <Header
        search={search}
        onSearchChange={setSearch}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Hero — only show when no active filters */}
        {activeCategory === 'all' && !search && (
          <Hero />
        )}

        {/* Filters */}
        <FilterBar
          categories={categories}
          activeCategory={activeCategory}
          onCategory={setActiveCategory}
          sortBy={sortBy}
          onSort={setSortBy}
          count={products.length}
        />

        {/* Grid */}
        <ProductGrid
          products={products}
          loading={loading}
          error={error}
          onSelect={setSelectedProduct}
          onReset={resetFilters}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-cream-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="font-serif text-lg text-ink">HAVEN</p>
          <p className="text-xs text-ink-faint">
            Data by{' '}
            <a href="https://fakestoreapi.com" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink-muted transition-colors">
              Fake Store API
            </a>
            {' '}· Built by{' '}
            <a href="https://isaramdev.com" target="_blank" rel="noopener noreferrer"
              className="underline underline-offset-2 hover:text-ink-muted transition-colors">
              Isabel Ramirez
            </a>
          </p>
        </div>
      </footer>

      {/* Overlays */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
      />
    </div>
  )
}

export default function App() {
  return (
    <CartProvider>
      <Store />
    </CartProvider>
  )
}
