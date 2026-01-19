"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function AddItemPage() {
  const [formData, setFormData] = useState({ name: '', price: '', description: '', image: '' });
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await fetch('/api/items', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("✅ Product Added Successfully!");
      router.push('/items');
      router.refresh();
    } else {
      alert("❌ Something went wrong");
    }
    setLoading(false);
  };

  return (
    <div className="max-w-xl mx-auto p-10 bg-white shadow-lg rounded-xl mt-10">
      <h1 className="text-2xl font-bold mb-6 text-center">Add New Mobile</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input 
          type="text" placeholder="Mobile Name" required
          className="w-full p-3 border rounded"
          onChange={(e) => setFormData({...formData, name: e.target.value})}
        />
        <input 
          type="number" placeholder="Price ($)" required
          className="w-full p-3 border rounded"
          onChange={(e) => setFormData({...formData, price: e.target.value})}
        />
        <input 
          type="text" placeholder="Image URL (Unsplash link)" required
          className="w-full p-3 border rounded"
          onChange={(e) => setFormData({...formData, image: e.target.value})}
        />
        <textarea 
          placeholder="Description" required
          className="w-full p-3 border rounded"
          onChange={(e) => setFormData({...formData, description: e.target.value})}
        />
        <button 
          disabled={loading}
          className="w-full bg-blue-600 text-white p-3 rounded hover:bg-blue-700"
        >
          {loading ? "Adding..." : "Add Mobile"}
        </button>
      </form>
    </div>
  );
}