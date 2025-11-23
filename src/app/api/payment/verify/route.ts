import { NextResponse } from 'next/server';
import crypto from 'crypto';
import { dbConnect } from '@/lib/db';
import Order from '@/models/Order';
export async function POST(req:Request){
  try{
    const { razorpay_payment_id, razorpay_order_id, razorpay_signature, orderId } = await req.json();
    const gen = crypto.createHmac('sha256', process.env.RAZORPAY_KEY_SECRET!).update(razorpay_order_id + '|' + razorpay_payment_id).digest('hex');
    if(gen !== razorpay_signature) return NextResponse.json({ok:false,message:'Invalid signature'},{status:400});
    await dbConnect();
    const order = await Order.findById(orderId);
    if(!order) return NextResponse.json({ok:false,message:'Order not found'},{status:404});
    order.status='paid'; order.paymentResult={razorpay_payment_id,razorpay_order_id,razorpay_signature}; await order.save();
    return NextResponse.json({ok:true,order});
  }catch(err:any){ return NextResponse.json({ok:false,message:err.message},{status:500}) }
}
