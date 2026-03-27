import { motion } from "motion/react";
import { Instagram, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-20 bg-white border-t border-ryse-gray">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 lg:col-span-2">
            <a href="/" className="font-serif text-4xl tracking-tighter flex items-center gap-2 mb-8">
              <span className="text-ryse-gold italic">RYSE</span>
              <span className="font-sans font-bold text-ryse-black">EXPERIENCE</span>
            </a>
            <p className="max-w-md text-ryse-black/40 font-light leading-relaxed mb-8">
              The ultimate stage transformation for experts, thought leaders, and TEDx aspirants. Stop speaking. Start performing.
            </p>
            <div className="flex items-center gap-6">
              {[Instagram, Linkedin, Twitter, Mail].map((Icon, i) => (
                <a key={i} href="#" className="text-ryse-black/40 hover:text-ryse-gold transition-colors">
                  <Icon size={24} />
                </a>
              ))}
            </div>
          </div>
 
          <div>
            <h4 className="text-sm font-mono uppercase tracking-[0.3em] text-ryse-black/60 mb-8">Quick Links</h4>
            <ul className="space-y-4 text-ryse-black/40 font-light">
              <li><a href="#experience" className="hover:text-ryse-gold transition-colors">The Experience</a></li>
              <li><a href="#experts" className="hover:text-ryse-gold transition-colors">The Experts</a></li>
              <li><a href="#package" className="hover:text-ryse-gold transition-colors">The Package</a></li>
              <li><a href="#outcome" className="hover:text-ryse-gold transition-colors">The Outcome</a></li>
            </ul>
          </div>
 
          <div>
            <h4 className="text-sm font-mono uppercase tracking-[0.3em] text-ryse-black/60 mb-8">Contact</h4>
            <ul className="space-y-4 text-ryse-black/40 font-light">
              <li>info@rockyourstageexperience.com</li>
              <li>Apply for the next cohort</li>
              <li>Join the community</li>
            </ul>
          </div>
        </div>
 
        <div className="pt-12 border-t border-ryse-black/5 flex flex-col md:flex-row items-center justify-between gap-6 text-[10px] font-mono uppercase tracking-[0.2em] text-ryse-black/20">
          <p>© 2026 Rock Your Stage Experience. All rights reserved.</p>
          <div className="flex items-center gap-8">
            <a href="#" className="hover:text-ryse-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-ryse-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
