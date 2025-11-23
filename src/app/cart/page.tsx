'use client';
import { useCart } from '@/context/CartContext';
import Link from 'next/link';
export default function CartPage(){
  const { cart, removeFromCart, clearCart } = useCart();
  const total = cart.reduce((s:number,c:any)=>s + c.product.price * c.qty, 0);
  if(cart.length===0) return <div className="text-center py-20">Your cart is empty</div>;
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>
      {cart.map((item:any)=>(<div key={item.product._id} className="flex justify-between items-center border-b py-3"><div>{item.product.name} x {item.qty}</div><div>₹{item.product.price * item.qty}</div><button onClick={()=>removeFromCart(item.product._id)} className="text-red-600">Remove</button></div>))}
      <div className="flex justify-between items-center mt-8"><h2>Total: ₹{total}</h2><Link href="/checkout" className="bg-green-600 text-white px-4 py-2 rounded">Checkout</Link></div>
    </div>
  );
}
