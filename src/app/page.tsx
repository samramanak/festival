"use client";
import Image from "next/image";
import Link from "next/link";

export default function FestivalPage() {
  return (
    <main className="bg-gradient-to-b from-pink-100 via-purple-200 to-yellow-100 text-gray-900">
      {/* Navbar */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-md">
        <nav className="container mx-auto flex justify-between items-center p-5">
          <h1 className="text-3xl font-extrabold text-purple-700 italic animate-pulse">
            🎊 Festival of Joy
          </h1>
          <ul className="flex gap-8 text-lg italic text-purple-800">
            <li><Link href="#home" className="hover:text-pink-500">Home</Link></li>
            <li><Link href="#about" className="hover:text-pink-500">About</Link></li>
            <li><Link href="#contact" className="hover:text-pink-500">Contact</Link></li>
          </ul>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="relative h-[75vh] flex items-center justify-center text-center text-white">
        <Image
          src="/fes.jpg" // apni image public folder me rakh lena
          alt="Festival Celebration"
          layout="fill"
          objectFit="cover"
          className="z-[-1] brightness-75"
        />
        <div className="bg-purple-800/60 p-10 rounded-2xl max-w-3xl">
          <h2 className="text-6xl font-extrabold italic mb-6 text-yellow-300 drop-shadow-lg animate-bounce">
            Samra Manak
          </h2>
          <p className="text-2xl italic text-pink-200">
            Celebrating colors, culture, and happiness around the world 🌸
          </p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-purple-700 mb-8">About Samra</h2>
        <p className="text-lg italic text-gray-700 max-w-3xl mx-auto leading-relaxed">
          Hello! I’m <span className="text-pink-600 font-semibold">Samra Manak</span>, 
          a creative and passionate person who loves exploring new traditions, art, and culture.  
          I enjoy bringing smiles through colors and celebrations — because every moment of life 
          deserves a little sparkle ✨. Festivals inspire me to connect with people, spread joy, and 
          celebrate togetherness in beautiful ways.
        </p>

        <div className="mt-12 flex justify-center">
          <Image
            src="/fes2.jpg"
            alt="Festival Celebration"
            width={600}
            height={400}
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="container mx-auto py-20 text-center">
        <h2 className="text-4xl font-bold italic text-purple-700 mb-8">Get in Touch</h2>
        <p className="text-lg italic text-gray-700 max-w-2xl mx-auto mb-12">
          Want to connect or collaborate? I’d love to hear from you.  
          Let’s make something creative and meaningful together!
        </p>

        <div className="max-w-lg mx-auto bg-white p-8 rounded-2xl shadow-xl space-y-4 border-2 border-purple-300">
          <input type="text" placeholder="Your Name" className="w-full border p-3 rounded-md" />
          <input type="email" placeholder="Your Email" className="w-full border p-3 rounded-md" />
          <textarea placeholder="Your Message" className="w-full border p-3 rounded-md"></textarea>
          <button className="bg-purple-600 text-white w-full py-3 rounded-full hover:bg-purple-700 transition">
            Send Message
          </button>
        </div>

        <div className="mt-10 text-gray-800">
          <p className="text-xl font-semibold italic text-purple-700">📞 0310-4157135</p>
          <p className="italic text-pink-600">Email: samramanak52@email.com</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-purple-700 py-6 text-center text-white">
        <p className="italic">© 2025 Samra Manak | Festival of Colors & Culture 🎨</p>
      </footer>
    </main>
  );
}
