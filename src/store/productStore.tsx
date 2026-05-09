import { makeAutoObservable, runInAction } from "mobx"

class ProductStore {
  products: any[] = []

  loading = false

  selectedCategory = ""

  searchTitle = ""

  minPrice = ""

  maxPrice = ""

  offset = 0

  limit = 10

  hasMore = true

  constructor() {
    makeAutoObservable(this)
  }

  getProducts = async (reset = false) => {
    this.loading = true

    try {
      if (reset) {
        this.offset = 0
      }

      let query: string[] = []

      if (this.selectedCategory) {
        query.push(`categorySlug=${this.selectedCategory}`)
      }

      if (this.searchTitle) {
        query.push(`title=${this.searchTitle}`)
      }

      if (this.minPrice) {
        query.push(`price_min=${this.minPrice}`)
      }

      if (this.maxPrice) {
        query.push(`price_max=${this.maxPrice}`)
      }

      query.push(`offset=${this.offset}`)
      query.push(`limit=${this.limit}`)

      const url =
        "https://api.escuelajs.co/api/v1/products/?" +
        query.join("&")

      const res = await fetch(url)

      const data = await res.json()

      runInAction(() => {
        if (reset) {
          this.products = data
        } else {
          this.products = [...this.products, ...data]
        }

        this.hasMore = data.length >= this.limit

        this.offset += this.limit

        this.loading = false
      })
    } catch (err) {
      runInAction(() => {
        this.loading = false
      })
    }
  }

  setCategory = (slug: string) => {
    this.selectedCategory = slug
    this.updateURL()
    this.getProducts(true)
  }

  setSearchTitle = (title: string) => {
    this.searchTitle = title
    this.updateURL()
    this.getProducts(true)
  }

  setMinPrice = (value: string) => {
    this.minPrice = value
    this.updateURL()
    this.getProducts(true)
  }

  setMaxPrice = (value: string) => {
    this.maxPrice = value
    this.updateURL()
    this.getProducts(true)
  }

  updateURL = () => {
    let query = new URLSearchParams()

    if (this.selectedCategory) {
      query.set("category", this.selectedCategory)
    }

    if (this.searchTitle) {
      query.set("title", this.searchTitle)
    }

    if (this.minPrice) {
      query.set("minPrice", this.minPrice)
    }

    if (this.maxPrice) {
      query.set("maxPrice", this.maxPrice)
    }

    window.history.replaceState(
      {},
      "",
      `${window.location.pathname}?${query.toString()}`
    )
  }

  loadFiltersFromURL = () => {
    const params = new URLSearchParams(window.location.search)

    this.selectedCategory = params.get("category") || ""

    this.searchTitle = params.get("title") || ""

    this.minPrice = params.get("minPrice") || ""

    this.maxPrice = params.get("maxPrice") || ""
  }
}

export default new ProductStore()