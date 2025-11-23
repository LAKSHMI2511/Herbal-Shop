import mongoose, { Schema, Document } from 'mongoose';
export interface IProduct extends Document { name:string; description?:string; price:number; category?:string; image?:string; stock?:number }
const ProductSchema = new Schema<IProduct>({ name:{type:String,required:true}, description:String, price:{type:Number,required:true}, category:String, image:String, stock:{type:Number,default:0} },{ timestamps:true });
export default mongoose.models.Product || mongoose.model<IProduct>('Product', ProductSchema);
