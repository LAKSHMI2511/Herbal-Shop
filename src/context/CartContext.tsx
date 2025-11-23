'use client';
import React, { createContext, useContext, useEffect, useState } from 'react';
type CartItem = { product: any; qty: number };
const CartContext = createContext<any>(null);
export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  useEffect(()=>{ const raw = localStorage.getItem('cart_v1'); if(raw) setCart(JSON.parse(raw)); },[]);
  useEffect(()=>{ localStorage.setItem('cart_v1', JSON.stringify(cart)); },[cart]);
  function addToCart(product: any, qty=1){ setCart(prev=>{ const idx=prev.findIndex(i=>i.product._id===product._id); if(idx>-1){ const copy=[...prev]; copy[idx].qty+=qty; return copy } return [...prev,{product,qty}]; }) }
  function removeFromCart(productId:string){ setCart(p=>p.filter(i=>i.product._id!==productId)) }
  function clearCart(){ setCart([]) }
  return <CartContext.Provider value={{cart,addToCart,removeFromCart,clearCart}}>{children}</CartContext.Provider>
}
export const useCart = ()=>useContext(CartContext);
