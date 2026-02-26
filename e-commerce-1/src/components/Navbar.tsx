import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 py-5 bg-black/40 backdrop-blur-md border-b border-gray-800">
      <h1 className="text-2xl font-bold text-indigo-500">BusinessStore</h1>

      <div className="flex gap-8 text-gray-300">
        <Link href="/">Home</Link>
        <Link href="/products">Products</Link>
        <Link href="/cart">Cart</Link>
        <Link href="/admin">Admin</Link>
      </div>
    </nav>
  );
}