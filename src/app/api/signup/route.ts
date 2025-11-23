import { NextResponse } from 'next/server';
import { dbConnect } from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcryptjs';
export async function POST(req:Request){
  try{
    const { name, email, password } = await req.json();
    if(!name||!email||!password) return NextResponse.json({message:'Missing fields'},{status:400});
    await dbConnect();
    const exists = await User.findOne({ email });
    if(exists) return NextResponse.json({message:'Email exists'},{status:400});
    const hashed = await bcrypt.hash(password,10);
    const u = await User.create({name,email,password:hashed});
    return NextResponse.json({ok:true,user:{id:u._id,name:u.name,email:u.email}});
  }catch(err:any){ return NextResponse.json({message:err.message},{status:500}) }
}
