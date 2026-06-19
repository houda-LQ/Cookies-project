// src/components/Navbar.jsx

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 px-10 py-5 flex items-center justify-between">

      {/* LOGO SMALL */}
      <img
        src="/logo cookie.png"
        alt="Drizzl Logo"
        className="w-14 md:w-16 object-contain"
      />

      {/* RIGHT BUTTON */}
      <a 
      href="https://www.whatsapp.com/"
  target="_blank"
  rel="noopener noreferrer" className="bg-[#6B3E2E] text-[#FFC1CC] px-5 py-2 rounded-full 
      font-semibold hover:scale-105 transition duration-300 shadow-lg">
        Order Now
      </a>

    </nav>
  );
}