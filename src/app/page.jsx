
import Link from "next/link";

export default function HomePage() {
  return (
    <div className="flex flex-col gap-20 pb-20">
      {/* 1. HERO SECTION */}
      <section className="h-[80vh] flex flex-col justify-center items-center text-center bg-gradient-to-r from-blue-600 to-indigo-700 text-white px-4">
        <h1 className="text-5xl md:text-7xl font-extrabold mb-4">Upgrade to MobileMania</h1>
        <p className="text-xl mb-8 opacity-90">Get the latest flagship phones at unbeatable prices.</p>
        <Link href="/items" className="bg-white text-blue-600 px-8 py-3 rounded-full font-bold hover:bg-gray-100 transition">
          Shop Now
        </Link>
      </section>

      {/* 2. TRENDING BRANDS */}
      <section className="container mx-auto text-center">
        <h2 className="text-3xl font-bold mb-8">Top Brands</h2>
        <div className="flex justify-center gap-10 flex-wrap opacity-50 grayscale hover:grayscale-0 transition cursor-default">
          <span className="text-2xl font-bold">APPLE</span>
          <span className="text-2xl font-bold">SAMSUNG</span>
          <span className="text-2xl font-bold">GOOGLE</span>
          <span className="text-2xl font-bold">XIAOMI</span>
          <span className="text-2xl font-bold">ONEPLUS</span>
        </div>
      </section>

      {/* 3. FEATURED PRODUCTS PREVIEW */}
      <section className="container mx-auto px-6 grid md:grid-cols-3 gap-8">
        {[1, 2, 3].map((i) => (
          <div key={i} className="border rounded-xl p-4 hover:shadow-xl transition">
            <div className="bg-gray-200 h-64 rounded-lg mb-4 flex items-center justify-center">Mobile Image</div>
            <h3 className="font-bold text-xl">iPhone 16 Pro Max</h3>
            <p className="text-blue-600 font-bold">$1299</p>
          </div>
        ))}
      </section>

      {/* 4. PROMO BANNER */}
      <section className="bg-black text-white py-16 px-10 text-center">
        <h2 className="text-4xl font-bold mb-4">Season Sale! 20% OFF</h2>
        <p className="mb-6">Use code: MOBILE26 at checkout.</p>
        <button className="border-2 border-white px-6 py-2 hover:bg-white hover:text-black transition">Explore Sale</button>
      </section>

      {/* 5. WHY CHOOSE US (Features) */}
      <section className="container mx-auto px-6 flex flex-wrap justify-between gap-10">
        <div className="flex-1 min-w-[250px] text-center p-6 bg-blue-50 rounded-lg">
          <div className="text-3xl mb-2">🚚</div>
          <h4 className="font-bold">Free Shipping</h4>
          <p className="text-sm text-gray-600">On all orders above $500</p>
        </div>
        <div className="flex-1 min-w-[250px] text-center p-6 bg-blue-50 rounded-lg">
          <div className="text-3xl mb-2">🛡️</div>
          <h4 className="font-bold">2 Year Warranty</h4>
          <p className="text-sm text-gray-600">Complete peace of mind</p>
        </div>
        <div className="flex-1 min-w-[250px] text-center p-6 bg-blue-50 rounded-lg">
          <div className="text-3xl mb-2">💳</div>
          <h4 className="font-bold">Secure Payment</h4>
          <p className="text-sm text-gray-600">100% encrypted checkout</p>
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="bg-gray-50 py-16">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">What Our Fans Say</h2>
          <p className="italic text-xl max-w-2xl mx-auto text-gray-700">
            "MobileMania is the only place I trust for my tech upgrades. The delivery was lightning fast!"
          </p>
          <p className="mt-4 font-bold">- Rahul K.</p>
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <section className="container mx-auto px-6 text-center">
        <div className="bg-blue-600 text-white p-12 rounded-3xl">
          <h2 className="text-3xl font-bold mb-4">Never Miss a Drop</h2>
          <p className="mb-8">Subscribe for exclusive early access to new launches.</p>
          <div className="flex justify-center max-w-md mx-auto gap-2">
            <input type="email" placeholder="Your email" className="p-3 rounded-lg w-full text-black" />
            <button className="bg-black px-6 py-3 rounded-lg font-bold">Join</button>
          </div>
        </div>
      </section>
    </div>
  );
}