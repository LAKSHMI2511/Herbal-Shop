import Link from 'next/link';
export default function Home(){ return (
  <div>
    <section className="text-center mb-10">
      <h1 className="text-4xl font-bold text-green-700">Pure & Natural Herbal Products</h1>
      <p className="text-gray-600 mt-2">Wellness from nature</p>
      <Link href="/products" className="inline-block mt-5 bg-green-600 text-white px-6 py-3 rounded">Shop Now</Link>
    </section>
  </div>
)}