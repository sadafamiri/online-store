import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="border-b border-[#E5E1D8] bg-[#F8F6F0]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-bold text-[#1F4D3A] hover:text-[#2E6B50]"
        >
          ShopStore
        </Link>

        {/* Navigation */}
        <div className="flex items-center gap-6 text-[#1F2937]">
          <Link href="/" className="transition-colors hover:text-[#1F4D3A]">
            Home
          </Link>

          <Link
            href="/products"
            className="transition-colors hover:text-[#1F4D3A]"
          >
            Products
          </Link>

          <Link
            href="/wishlist"
            className="transition-colors hover:text-[#1F4D3A]"
          >
            Wishlist
          </Link>

          <Link href="/cart" className="transition-colors hover:text-[#1F4D3A]">
            🛒 Cart
          </Link>

          <Link
            href="/login"
            className="transition-colors hover:text-[#1F4D3A]"
          >
            Login
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
