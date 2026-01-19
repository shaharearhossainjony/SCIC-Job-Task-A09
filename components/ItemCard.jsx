import ItemCard from '@/components/ItemCard';
import { promises as fs } from 'fs';

export default async function ItemsPage() {
  const file = await fs.readFile(process.cwd() + '/data/items.json', 'utf8');
  const items = JSON.parse(file);

  return (
    <div className="p-10 grid grid-cols-1 md:grid-cols-3 gap-6">
      {items.map((item) => (
        <ItemCard key={item.id} item={item} />
      ))}
    </div>
  );
}