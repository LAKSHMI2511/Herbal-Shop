'use client';
import Link from 'next/link';
import { useCart } from '../context/CartContext';
import { signOut, useSession } from 'next-auth/react';
export default function Navbar(){
  const { cart } = useCart();
  const { data: session } = useSession();
  return (
    <nav className="bg-green-700 text-white py-4 px-6 flex justify-between items-center">
      <Link href="/" className="font-bold text-xl">HerbalShop 🌿</Link>
      <div className="flex items-center gap-6">
        <Link href="/products" className="hover:underline">Products</Link>
        <Link href="/cart" className="hover:underline">Cart ({cart.length})</Link>
        {session?.user ? (
          <>
            <span>Hi, {session.user?.name || session.user?.email}</span>
            <button onClick={() => signOut()} className="bg-transparent underline">Sign out</button>
          </>
        ) : <Link href="/signin" className="hover:underline">Sign In</Link>}
      </div>
    </nav>
  );
}
