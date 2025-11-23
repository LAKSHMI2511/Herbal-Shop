import { NextResponse } from 'next/server';
import Razorpay from 'razorpay';
import { dbConnect } from '@/lib/db';
import Product from '@/models/Product';
import Order from '@/models/Order';
import { getServerSession } from 'next-auth/next';
import { authOptions } from '@/lib/nextauthOptions';
const instance = new Razorpay({ key_id: process.env.RAZORPAY_KEY_ID!, key_secret: process.env.RAZORPAY_KEY_SECRET! });
export async function POST(req:Request){
  try{
    const session = await getServerSession(authOptions);
    if(!session) return NextResponse.json({message:'Unauthorized'},{status:401});
    const { items } = await req.json();
    await dbConnect();
    let total=0; const orderItems=[];
    for(const it of items){ const p=await Product.findById(it.productId); if(!p) return NextResponse.json({message:'Product missing'},{status:400}); total+=p.price*it.qty; orderItems.push({product:p._id,qty:it.qty,price:p.price}); }
    const order = await Order.create({ user:(session as any).user.id, items: orderItems, totalAmount: total, paymentMethod:'razorpay', status:'created' });
    const opts = { amount: Math.round(total*100), currency:'INR', receipt:`rcpt_${order._id}`, notes:{orderId:order._id.toString()} };
    const rpOrder = await instance.orders.create(opts);
    return NextResponse.json({ razorpayOrder: rpOrder, orderId: order._id });
  }catch(err:any){ return NextResponse.json({message:err.message},{status:500}) }
}
