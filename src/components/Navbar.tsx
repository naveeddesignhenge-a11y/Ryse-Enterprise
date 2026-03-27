import { motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Who It's For", href: "#who-it-is-for" },
    { name: "Program", href: "#program" },
    { name: "Experts", href: "#experts" },
    { name: "Deliverables", href: "#deliverables" },
    { name: "FAQ", href: "#faq" },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-ryse-black/5">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <a href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-ryse-black rounded-lg flex items-center justify-center group-hover:bg-ryse-gold transition-colors duration-500">
            <span className="text-ryse-gold group-hover:text-white font-serif font-bold text-2xl italic">R</span>
          </div>
          <span className="font-serif text-2xl font-bold tracking-tighter flex items-center gap-1">
            <span className="text-ryse-black">RYSE</span>
            <span className="hidden sm:inline text-ryse-gold/40 font-light tracking-[0.2em] text-xs ml-2">EXPERIENCE</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-[10px] font-mono uppercase tracking-[0.2em] text-ryse-black/60 hover:text-ryse-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#apply"
            className="bg-ryse-gold text-white px-8 py-3 rounded-full font-serif font-bold text-sm hover:bg-ryse-black transition-all duration-500 shadow-xl shadow-ryse-gold/20"
          >
            Apply Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          className="lg:hidden text-ryse-black p-2"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className="lg:hidden bg-white border-b border-ryse-black/5 px-6 py-8 flex flex-col gap-6 overflow-hidden"
        >
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-lg font-serif font-bold uppercase tracking-widest text-ryse-black hover:text-ryse-gold transition-colors"
            >
              {link.name}
            </a>
          ))}
          <a
            href="#apply"
            onClick={() => setIsOpen(false)}
            className="bg-ryse-gold text-white px-6 py-4 rounded-full font-serif font-bold text-center text-lg"
          >
            Apply Now
          </a>
        </motion.div>
      )}
    </nav>
  );
}
