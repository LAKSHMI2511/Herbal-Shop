'use client';
import { useCart } from '@/context/CartContext';
import { useRouter } from 'next/navigation';
declare global { interface Window { Razorpay: any } }
export default function CheckoutPage(){
  const { cart, clearCart } = useCart();
  const router = useRouter();
  const total = cart.reduce((s:number,c:any)=>s + c.product.price * c.qty, 0);
  async function pay(){
    const items = cart.map((c:any)=>({ productId: c.product._id, qty: c.qty }));
    const res = await fetch('/api/payment/razorpay', { method:'POST', headers:{'Content-Type':'application/json'}, body: JSON.stringify({ items })});
    const data = await res.json();
    if(!res.ok) return alert(data.message || 'error');
    const { razorpayOrder, orderId } = data;
    const options = { key: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID, amount: razorpayOrder.amount, currency: razorpayOrder.currency, order_id: razorpayOrder.id, handler: async function(response:any){ const verify = await fetch('/api/payment/verify',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...response, orderId})}); const v=await verify.json(); if(v.ok){ clearCart(); router.push('/success') } else alert('verify failed') }, prefill:{}, notes:{orderId: orderId.toString()}, theme:{color:'#059669'} };
    const rzp = new window.Razorpay(options); rzp.open();
  }
  return (
    <div className="max-w-3xl mx-auto py-10">
      <h1 className="text-2xl font-bold mb-6">Checkout</h1>
      <div className="mb-4">Total: ₹{total}</div>
      <button onClick={pay} className="bg-green-600 text-white px-4 py-2 rounded">Pay with Razorpay</button>
    </div>
  );
}
