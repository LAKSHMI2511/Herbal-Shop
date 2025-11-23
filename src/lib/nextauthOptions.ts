import CredentialsProvider from 'next-auth/providers/credentials';
import GoogleProvider from 'next-auth/providers/google';
import { NextAuthOptions } from 'next-auth';
import { dbConnect } from '../lib/db';
import User from '../models/User';
import bcrypt from 'bcryptjs';
export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: 'Credentials',
      credentials: { email:{label:'Email',type:'email'}, password:{label:'Password',type:'password'} },
      async authorize(credentials:any){ await dbConnect(); const user = await User.findOne({ email: credentials?.email }); if(!user) throw new Error('No user'); if(!user.password) throw new Error('Use OAuth'); const ok = await bcrypt.compare(credentials.password, user.password); if(!ok) throw new Error('Invalid'); return { id:user._id.toString(), name:user.name, email:user.email } as any; }
    }),
    GoogleProvider({ clientId: process.env.GOOGLE_CLIENT_ID!, clientSecret: process.env.GOOGLE_CLIENT_SECRET! })
  ],
  session: { strategy:'jwt' },
  callbacks: {
    async jwt({ token, user }) { if(user) token = {...token, ...user} as any; return token; },
    async session({ session, token }) { (session as any).user.id = (token as any).id || (token as any)._id; return session; }
  },
  pages: { signIn: '/signin' },
  secret: process.env.NEXTAUTH_SECRET
};
