import mongoose, { Schema, Document } from 'mongoose';
export interface IOrder extends Document { user: mongoose.Types.ObjectId; items:any[]; totalAmount:number; paymentMethod:string; paymentResult?:any; status?:string }
const OrderSchema = new Schema<IOrder>({ user:{type:Schema.Types.ObjectId,ref:'User'}, items:[{product:{type:Schema.Types.ObjectId,ref:'Product'},qty:Number,price:Number}], totalAmount:Number, paymentMethod:String, paymentResult:Object, status:{type:String,default:'pending'} },{timestamps:true});
export default mongoose.models.Order || mongoose.model<IOrder>('Order', OrderSchema);
