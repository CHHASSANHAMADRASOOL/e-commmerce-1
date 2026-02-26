import Link from "next/link";

export default function Hero() {
  return (
    <section className="flex flex-col items-center justify-center text-center py-32 px-6">
      <h2 className="text-5xl font-extrabold bg-gradient-to-r from-indigo-500 to-purple-600 bg-clip-text text-transparent">
        Premium Business E-Commerce
      </h2>

      <p className="mt-6 text-gray-400 max-w-2xl">
        High quality digital products for modern businesses. 
        Professional, secure and scalable platform.
      </p>

      <Link
        href="/products"
        className="mt-10 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-lg font-semibold transition"
      >
        Explore Products
      </Link>
    </section>
  );
}