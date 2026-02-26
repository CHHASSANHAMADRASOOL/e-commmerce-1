import { Product } from "@/data/products";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="bg-gray-900 rounded-2xl shadow-xl overflow-hidden hover:scale-105 transition duration-300">
      <img src={product.image} alt={product.name} />

      <div className="p-6">
        <h3 className="text-xl font-bold">{product.name}</h3>
        <p className="text-indigo-400 mt-2 text-lg">${product.price}</p>

        <button className="mt-4 w-full bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg transition">
          Add to Cart
        </button>
      </div>
    </div>
  );
}