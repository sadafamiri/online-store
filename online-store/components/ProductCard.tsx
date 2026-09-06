import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-lg">
      
      {/* Product Image */}
      <div className="relative aspect-square overflow-hidden bg-gray-100">
        <img
          src={product.image}
          alt={product.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />

        {/* Wishlist */}
        <button
          className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white shadow-md transition hover:scale-110"
          aria-label={`Add ${product.title} to wishlist`}
        >
          ❤️
        </button>
      </div>

      {/* Product Information */}
      <div className="p-4">
        <h2 className="text-lg font-semibold text-gray-900">
          {product.title}
        </h2>

        <p className="mt-1 text-sm text-gray-500">
          {product.category}
        </p>

        <div className="mt-3 flex items-center justify-between">
          <span className="text-sm text-yellow-500">
            ⭐ {product.rating}
          </span>

          <span className="text-lg font-bold text-gray-900">
            ${product.price}
          </span>
        </div>

        <button className="mt-4 w-full rounded-lg bg-black px-4 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800">
          Add to Cart
        </button>
      </div>
    </div>
  );
}