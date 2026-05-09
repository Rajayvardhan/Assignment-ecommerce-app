import { useEffect, useState } from "react"
import productStore from "../store/productStore"
import { observer } from "mobx-react-lite"
import ProductCard from "../components/ProductCard"
import Loader from "../components/Loder"

const Home = () => {
  const [categories, setCategories] = useState<any[]>([])
  const [categoryLoading, setCategoryLoading] = useState(true)

  useEffect(() => {
    productStore.loadFiltersFromURL()

    productStore.getProducts(true)

    fetch("https://api.escuelajs.co/api/v1/categories")
      .then((res) => res.json())
      .then((data) => {
        setCategories(data || [])
        setCategoryLoading(false)
      })
      .catch(() => {
        setCategoryLoading(false)
      })
  }, [])

  return (
    <>
      {/* FILTER SECTION */}
      <div
        style={{
          display: "flex",
          gap: "10px",
          padding: "20px",
          flexWrap: "wrap",
          alignItems: "center",
        }}
      >
        <input
          type="text"
          placeholder="Search product..."
          value={productStore.searchTitle}
          onChange={(e) =>
            productStore.setSearchTitle(e.target.value)
          }
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            flex: 1,
            minWidth: "220px",
            outline: "none",
          }}
        />

        <input
          type="number"
          placeholder="Min Price"
          value={productStore.minPrice}
          onChange={(e) =>
            productStore.setMinPrice(e.target.value)
          }
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "140px",
            outline: "none",
          }}
        />

        <input
          type="number"
          placeholder="Max Price"
          value={productStore.maxPrice}
          onChange={(e) =>
            productStore.setMaxPrice(e.target.value)
          }
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            width: "140px",
            outline: "none",
          }}
        />
      </div>

      {/* CATEGORY BAR */}
      <div
        style={{
          display: "flex",
          overflowX: "auto",
          gap: "10px",
          padding: "10px",
          borderBottom: "1px solid #eee",
        }}
      >
        {/* CATEGORY LOADER */}
        {categoryLoading ? (
          <Loader />
        ) : (
          <>
            {/* ALL BUTTON */}
            <div
              onClick={() => productStore.setCategory("")}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
                border: "1px solid #ddd",
                borderRadius: "20px",
                whiteSpace: "nowrap",
                background:
                  productStore.selectedCategory === ""
                    ? "#111"
                    : "#fff",
                color:
                  productStore.selectedCategory === ""
                    ? "#fff"
                    : "#000",
                fontWeight: "500",
              }}
            >
              All
            </div>

            {/* CATEGORY LIST */}
            {categories
              .filter((cat) => cat?.name)
              .map((cat) => (
                <div
                  key={cat.id}
                  onClick={() =>
                    productStore.setCategory(cat.slug)
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "8px",
                    padding: "8px 12px",
                    cursor: "pointer",
                    border: "1px solid #eee",
                    borderRadius: "20px",
                    whiteSpace: "nowrap",
                    background:
                      productStore.selectedCategory === cat.slug
                        ? "#111"
                        : "#fff",
                    color:
                      productStore.selectedCategory === cat.slug
                        ? "#fff"
                        : "#000",
                    transition: "0.3s",
                  }}
                >
                  <img
                    src={
                      cat.image ||
                      "https://via.placeholder.com/30"
                    }
                    alt={cat.name}
                    style={{
                      width: 25,
                      height: 25,
                      borderRadius: "50%",
                      objectFit: "cover",
                    }}
                    onError={(e) => {
                      e.currentTarget.src =
                        "https://via.placeholder.com/30"
                    }}
                  />

                  <span>{cat.name}</span>
                </div>
              ))}
          </>
        )}
      </div>

      {/* PRODUCT LOADER */}
      {productStore.loading && <Loader />}

      {/* EMPTY STATE */}
      {!productStore.loading &&
        productStore.products.length === 0 && (
          <div
            style={{
              textAlign: "center",
              padding: "30px",
              fontSize: "18px",
            }}
          >
            No products found 😢
          </div>
        )}

      {/* PRODUCTS GRID */}
      {!productStore.loading && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns:
              "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "20px",
            padding: "20px",
          }}
        >
          {productStore.products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}

      {/* VIEW MORE BUTTON */}
      {!productStore.loading && productStore.hasMore && (
        <div style={{ textAlign: "center", margin: "20px" }}>
          <button
            onClick={() => productStore.getProducts()}
            style={{
              padding: "12px 22px",
              background: "#111",
              color: "#fff",
              border: "none",
              cursor: "pointer",
              borderRadius: "8px",
              fontWeight: "600",
            }}
          >
            View More
          </button>
        </div>
      )}
    </>
  )
}

export default observer(Home)