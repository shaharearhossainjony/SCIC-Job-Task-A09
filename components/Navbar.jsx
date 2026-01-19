"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const checkAuth = () => {
      const session = document.cookie.includes("session=true");
      setIsLoggedIn(session);
    };

    checkAuth();
    window.addEventListener("focus", checkAuth);
    return () => window.removeEventListener("focus", checkAuth);
  }, []);

  const handleLogout = () => {
    document.cookie = "session=; path=/; expires=Thu, 01 Jan 1970 00:00:00 UTC;";
    setIsLoggedIn(false);
    router.push("/login");
    router.refresh();
  };

  return (
    <nav className="bg-white border-b sticky top-0 z-50 px-6 py-4 shadow-sm">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-black text-blue-600 tracking-tighter">
          MOBILE<span className="text-black">MANIA</span>
        </Link>
        
        <div className="hidden md:flex space-x-8 font-semibold text-gray-600">
          <Link href="/" className="hover:text-blue-600 transition">Home</Link>
          <Link href="/items" className="hover:text-blue-600 transition">All Items</Link>
          {isLoggedIn && (
            <Link href="/add-item" className="text-emerald-600 hover:text-emerald-700 transition">
              + Add Product
            </Link>
          )}
        </div>

        <div>
          {isLoggedIn ? (
            <button 
              onClick={handleLogout}
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition shadow-md"
            >
              Logout
            </button>
          ) : (
            <Link 
              href="/login" 
              className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition shadow-md"
            >
              Login
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}