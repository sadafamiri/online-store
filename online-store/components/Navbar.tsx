import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="border-b bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          ShopStore
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6">
          <Link href="/" className="hover:text-gray-600">
            Home
          </Link>

          <Link href="/products" className="hover:text-gray-600">
            Products
          </Link>

          <Link href="/wishlist" className="hover:text-gray-600">
            ❤️ Wishlist
          </Link>

          <Link href="/cart" className="hover:text-gray-600">
            🛒 Cart
          </Link>

          <Link href="/login" className="hover:text-gray-600">
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
