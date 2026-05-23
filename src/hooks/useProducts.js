import { useState, useEffect, useCallback } from 'react'

const BASE = 'https://fakestoreapi.com'

/**
 * Fetches all products and categories from the Fake Store API.
 * Provides client-side filtering, search, and sort without extra round-trips.
 */
export function useProducts() {
  const [allProducts, setAllProducts]   = useState([])
  const [categories, setCategories]     = useState([])
  const [loading, setLoading]           = useState(true)
  const [error, setError]               = useState(null)

  // Filter / sort state
  const [search, setSearch]             = useState('')
  const [activeCategory, setActiveCategory] = useState('all')
  const [sortBy, setSortBy]             = useState('default') // default | price-asc | price-desc | rating | name

  const fetchData = useCallback(async () => {
    setLoading(true)
    setError(null)
    try {
      const [productsRes, catsRes] = await Promise.all([
        fetch(`${BASE}/products`),
        fetch(`${BASE}/products/categories`),
      ])
      if (!productsRes.ok || !catsRes.ok) throw new Error('Failed to load products.')
      const [products, cats] = await Promise.all([productsRes.json(), catsRes.json()])
      setAllProducts(products)
      setCategories(['all', ...cats])
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => { fetchData() }, [fetchData])

  // Derived: filtered + sorted products
  const products = (() => {
    let list = allProducts

    if (activeCategory !== 'all')
      list = list.filter((p) => p.category === activeCategory)

    if (search.trim())
      list = list.filter((p) =>
        p.title.toLowerCase().includes(search.toLowerCase())
      )

    switch (sortBy) {
      case 'price-asc':  list = [...list].sort((a, b) => a.price - b.price); break
      case 'price-desc': list = [...list].sort((a, b) => b.price - a.price); break
      case 'rating':     list = [...list].sort((a, b) => b.rating.rate - a.rating.rate); break
      case 'name':       list = [...list].sort((a, b) => a.title.localeCompare(b.title)); break
      default:           break
    }

    return list
  })()

  return {
    products,
    categories,
    loading,
    error,
    search, setSearch,
    activeCategory, setActiveCategory,
    sortBy, setSortBy,
    refetch: fetchData,
  }
}
