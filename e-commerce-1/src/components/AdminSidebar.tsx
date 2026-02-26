import Link from "next/link";

export default function AdminSidebar() {
  return (
    <aside className="w-64 bg-black/60 backdrop-blur-lg border-r border-gray-800 p-6">
      <h2 className="text-2xl font-bold text-indigo-500 mb-10">
        Business Admin
      </h2>

      <nav className="flex flex-col gap-6 text-gray-300">
        <Link href="/admin" className="hover:text-indigo-500 transition">
          Dashboard
        </Link>

        <Link href="/products" className="hover:text-indigo-500 transition">
          Products
        </Link>

        <Link href="/" className="hover:text-indigo-500 transition">
          Store
        </Link>
      </nav>
    </aside>
  );
}