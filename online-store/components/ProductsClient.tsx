"use client";

import { useMemo, useState } from "react";
import ProductCard from "@/components/ProductCard";
import { products } from "@/data/products";

type SortOption =
  | "default"
  | "price-low"
  | "price-high"
  | "rating-high";

const categories = [
  "All",
  "Electronics",
  "Clothing",
  "Shoes",
  "Accessories",
] as const;

type Category = (typeof categories)[number];
export default function ProductsClient() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<Category>("All");
  const [sort, setSort] = useState<SortOption>("default");

  const filteredProducts = useMemo(() => {
    const result = products.filter((product) => {
      const matchesSearch = product.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" || product.category === category;

      return matchesSearch && matchesCategory;
    });

    if (sort === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sort === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sort === "rating-high") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [search, category, sort]);
  return (
    <div>
      {/* Search and Filters */}

      <div className="mb-8 rounded-xl border border-gray-200 bg-white p-4 sm:p-5">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-end">
          {/* Search */}
          <div className="md:col-span-1">
            <label
              htmlFor="product-search"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Search
            </label>

            <input
              id="product-search"
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products..."
              className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            />
          </div>

          {/* Category */}
          <div>
            <label
              htmlFor="category"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Category
            </label>

            <select
              id="category"
              value={category}
              onChange={(e) =>
                setCategory(e.target.value as Category)
              }
              className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>

          {/* Sort */}
          <div>
            <label
              htmlFor="sort"
              className="mb-2 block text-sm font-medium text-gray-700"
            >
              Sort
            </label>

            <select
              id="sort"
              value={sort}
              onChange={(e) =>
                setSort(e.target.value as SortOption)
              }
              className="h-11 w-full rounded-lg border border-gray-300 bg-white px-4 outline-none transition focus:border-black focus:ring-1 focus:ring-black"
            >
              <option value="default">Default</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating-high">Rating: High to Low</option>
            </select>
          </div>

        </div>
      </div>


      {/* Results Count */}
      <div className="mb-5">
        <p className="text-sm text-gray-600">
          {filteredProducts.length}{" "}
          {filteredProducts.length === 1 ? "product" : "products"} found
        </p>
      </div>

      {/* Product Grid */}
      {filteredProducts.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="rounded-lg border border-gray-200 bg-white py-16 text-center">
          <h2 className="text-xl font-semibold text-gray-900">
            No products found
          </h2>

          <p className="mt-2 text-gray-500">
            Try changing your search or category.
          </p>
        </div>
      )}
    </div>
  );
}