'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
export default function ProductCard({ product }: { product: any }) {
  const { addToCart } = useCart();
  return (
    <div className="border p-4 rounded-lg shadow">
      {product.image && <img src={product.image} alt={product.name} className="w-full h-44 object-cover rounded mb-3"/>}
      <h3 className="text-lg font-semibold">{product.name}</h3>
      <p className="text-green-700 font-bold">₹{product.price}</p>
      <div className="mt-3 flex gap-2">
        <button onClick={()=>addToCart(product,1)} className="bg-green-600 text-white px-3 py-1 rounded">Add</button>
        <Link href={`/product/${product._id}`} className="px-3 py-1 border rounded">View</Link>
      </div>
    </div>
  )
}
