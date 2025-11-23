import { dbConnect } from '../../../lib/db';
import Product from '../../../models/Product';
import AddToCartClient from '../../../components/AddToCartClient';
export default async function ProductPage({ params }: any){
  await dbConnect();
  const product = await Product.findById(params.id).lean();
  if(!product) return <div>Not found</div>;
  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold">{product.name}</h1>
      <p className="mt-2">{product.description}</p>
      <p className="mt-4 text-green-700">₹{product.price}</p>
      <div className="mt-6"><AddToCartClient product={product}/></div>
    </div>
  );
}
