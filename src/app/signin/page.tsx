'use client';
import { signIn } from 'next-auth/react';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
export default function SignIn(){ const [email,setEmail]=useState(''); const [password,setPassword]=useState(''); const router = useRouter();
  async function submit(e:any){ e.preventDefault(); const res:any = await signIn('credentials',{ redirect:false, email, password }); if(res?.error) alert(res.error); else router.push('/'); }
  return (<div className="max-w-md mx-auto py-12"><h1 className="text-2xl mb-4">Sign In</h1><form onSubmit={submit} className="space-y-3"><input value={email} onChange={e=>setEmail(e.target.value)} placeholder='Email' className='w-full border p-2'/><input value={password} onChange={e=>setPassword(e.target.value)} placeholder='Password' type='password' className='w-full border p-2'/><button className='w-full bg-green-600 text-white p-2 rounded' type='submit'>Sign in</button></form><button className='w-full border p-2 mt-3' onClick={()=>signIn('google')}>Sign in with Google</button></div>) }
