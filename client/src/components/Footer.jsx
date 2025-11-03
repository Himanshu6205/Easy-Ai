import React from 'react'

const Footer = () => {
  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
        * {
          font-family: 'Poppins', sans-serif;
        }
      `}</style>

      <footer className="flex flex-col items-center justify-center gap-6 py-10 px-6 text-sm text-gray-400 bg-black">
        {/* Logo */}
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-indigo-600 bg-clip-text text-transparent">
          Easy Ai
        </h1>

        {/* Info */}
        <p className="text-center max-w-md">
          Easy Ai helps you explore AI tools and resources with ease.  
          Making technology simple and accessible for everyone.
        </p>

        {/* Links Section */}
        <div className="flex flex-wrap justify-center gap-6 text-gray-300">
          <a href="/about" className="hover:text-indigo-400 transition">About Us</a>
          <a href="/contact" className="hover:text-indigo-400 transition">Contact</a>
          <a href="/tools" className="hover:text-indigo-400 transition">AI Tools</a>
          <a href="/privacy" className="hover:text-indigo-400 transition">Privacy Policy</a>
          <a href="/terms" className="hover:text-indigo-400 transition">Terms & Conditions</a>
        </div>

        {/* Bottom note */}
        <p className="text-gray-500 text-xs text-center">
          © 2025 Easy Ai. All rights reserved.
        </p>
      </footer>
    </>
  )
}

export default Footer
 