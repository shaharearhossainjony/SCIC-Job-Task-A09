import fs from 'fs/promises';
import path from 'path';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function ItemDetailsPage({ params }) {
  const { id } = await params;
  const filePath = path.join(process.cwd(), 'data', 'items.json');
  const jsonData = await fs.readFile(filePath, 'utf8');
  const items = JSON.parse(jsonData);

  const item = items.find((i) => i.id === id);

  if (!item) {
    return notFound();
  }

  return (
    <div className="max-w-5xl mx-auto px-6 py-16">
      <Link 
        href="/items" 
        className="text-blue-600 hover:underline mb-8 inline-block font-medium"
      >
        ← Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center bg-white p-8 rounded-3xl shadow-sm border">
        {/* Left Side: Image */}
        <div className="bg-gray-50 rounded-2xl p-6 flex justify-center">
          <img 
            src={item.image} 
            alt={item.name} 
            className="max-h-[500px] object-contain transition-transform hover:scale-105 duration-300"
          />
        </div>

        {/* Right Side: Details */}
        <div className="space-y-6">
          <h1 className="text-4xl font-black text-gray-900">{item.name}</h1>
          
          <div className="flex items-center gap-4">
            <span className="text-3xl font-bold text-blue-600">${item.price}</span>
            <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-bold">
              In Stock
            </span>
          </div>

          <div className="border-t border-b py-6">
            <h3 className="font-bold text-gray-800 mb-2">Description</h3>
            <p className="text-gray-600 leading-relaxed">
              {item.description}
            </p>
          </div>

          <div className="space-y-3">
            <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition shadow-lg shadow-blue-100">
              Buy Now
            </button>
            <button className="w-full bg-gray-100 text-gray-800 py-4 rounded-xl font-bold hover:bg-gray-200 transition">
              Add to Wishlist
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}