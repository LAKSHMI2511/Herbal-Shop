'use client';
import { useCart } from '@/context/CartContext';
export default function AddToCartClient({ product }: { product: any }){
  const { addToCart } = useCart();
  return <button onClick={()=>addToCart(product,1)} className="bg-green-600 text-white px-4 py-2 rounded">Add to cart</button>
}
