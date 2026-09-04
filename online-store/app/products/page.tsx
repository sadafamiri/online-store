import ProductsClient from "@/components/ProductsClient";

export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-10 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Products
          </h1>

          <p className="mt-2 text-gray-600">
            Browse our collection of products.
          </p>
        </div>

        <ProductsClient />
      </div>
    </main>
  );
}