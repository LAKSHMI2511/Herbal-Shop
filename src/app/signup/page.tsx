'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function SignUp(){ const [name,setName]=useState(''); const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const router = useRouter();
  async function submit(e:any){ e.preventDefault(); const res = await fetch('/api/signup',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({name,email,password})}); const data = await res.json(); if(!res.ok) alert(data.message||'error'); else router.push('/signin'); }
  return (<div className='max-w-md mx-auto py-12'><h1 className='text-2xl mb-4'>Sign Up</h1><form onSubmit={submit} className='space-y-3'><input value={name} onChange={e=>setName(e.target.value)} placeholder='Name' className='w-full border p-2'/><input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='w-full border p-2'/><input value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' type='password' className='w-full border p-2'/><button className='w-full bg-green-600 text-white p-2 rounded' type='submit'>Create account</button></form></div>) }
