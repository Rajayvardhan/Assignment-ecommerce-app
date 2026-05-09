const BASE_URL = "https://api.escuelajs.co/api/v1"

export const fetchProducts = async (categorySlug?: string) => {
  let url = `${BASE_URL}/products`

  if (categorySlug) {
    url = `${BASE_URL}/products/?categorySlug=${categorySlug}`
  }

  const res = await fetch(url)
  return res.json()
}