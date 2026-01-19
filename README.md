# MobileMania - Premium Smartphone Store

A modern Next.js 15 application for browsing and managing the latest mobile devices.

## 🚀 Technologies Used
- **Frontend:** Next.js 15 (App Router), JavaScript
- **Styling:** Tailwind CSS
- **Database:** Local JSON (data/items.json)
- **API:** Next.js Route Handlers
- **Auth:** Mock Cookie-based Authentication

## 🛠️ Setup & Installation
1. Clone the repository.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start the development server.
4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📍 Route Summary
- `/` - Landing Page (7 Unique Sections)
- `/items` - Public Item List Page
- `/items/[id]` - Item Details Page
- `/login` - Mock Login Page (Admin Access)
- `/add-item` - Protected Page to add new products (Requires Login)

## ✨ Implemented Features
- **Modern UI:** Responsive Navbar and Footer with a premium bento-style landing page.
- **Dynamic Routing:** Individual pages for every mobile device.
- **Authentication:** Mock login logic with cookie storage. Only logged-in users can see the "Add Product" link and access the form.
- **JSON API:** Full integration with a local JSON file to read and write product data.
- **Responsive Design:** Fully optimized for Mobile, Tablet, and Desktop views.

## 🔑 Mock Credentials
- **Email:** admin@mobilemania.com
- **Password:** password123