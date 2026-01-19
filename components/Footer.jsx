export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-6 text-center md:text-left grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-bold mb-4">MobileMania</h3>
          <p className="text-gray-400 text-sm">The best marketplace for your next smartphone upgrade.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Quick Links</h4>
          <ul className="text-gray-400 space-y-2 text-sm">
            <li>Privacy Policy</li>
            <li>Terms of Service</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div>
          <p className="text-gray-400 text-sm">&copy; 2026 MobileMania. Built with Next.js 15.</p>
        </div>
      </div>
    </footer>
  );
}