import fs from 'fs/promises';
import path from 'path';
import Link from 'next/link';

export default async function ItemsPage() {

  const filePath = path.join(process.cwd(), 'data', 'items.json');

  const jsonData = await fs.readFile(filePath, 'utf8');
  const items = JSON.parse(jsonData);

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-extrabold mb-10 text-center text-gray-900">
        Explore All Mobiles
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {items.map((item) => (
          <div key={item.id} className="bg-white border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300">
            {/* Item Image */}
            <div className="h-64 bg-gray-100 relative">
              <img 
                src={item.image} 
                alt={item.name} 
                className="w-full h-full object-contain p-4"
              />
            </div>

            {/* Item Content */}
            <div className="p-6">
              <div className="flex justify-between items-start mb-2">
                <h2 className="text-xl font-bold text-gray-800">{item.name}</h2>
                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm font-bold">
                  ${item.price}
                </span>
              </div>
              
              <p className="text-gray-500 text-sm mb-6 line-clamp-2">
                {item.description}
              </p>

              <Link 
                href={`/items/${item.id}`}
                className="block w-full text-center bg-gray-900 text-white py-3 rounded-xl font-semibold hover:bg-gray-800 transition"
              >
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}