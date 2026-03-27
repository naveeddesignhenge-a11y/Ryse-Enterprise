import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function Hero() {
  const highlights = [
    "2-Day Live Bootcamp",
    "Professional Speaker Reel + Headshots",
    "Interview and B Roll Footage",
    "LIVE Stage Experience (Filmed)",
    "TEDx-Level Coaching"
  ];

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/4 w-1/2 h-full bg-ryse-gold/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif leading-[0.9] text-ryse-black mb-8">
              Become the Speaker People <span className="text-ryse-gold italic">Remember</span>, Book, and Pay in Just 8 Weeks
            </h1>
            <p className="text-xl md:text-2xl text-ryse-black/60 font-light mb-12 leading-relaxed max-w-xl">
              Turn your message into a powerful, polished talk—and walk away with professional media assets, stage footage, and the confidence to own any room.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-6 mb-12">
              <button className="px-10 py-5 bg-ryse-gold text-white rounded-full font-medium text-lg hover:bg-ryse-gold/90 transition-all shadow-xl shadow-ryse-gold/20 flex items-center justify-center gap-2">
                👉 Apply Now
              </button>
              <button className="px-10 py-5 border border-ryse-black/10 text-ryse-black rounded-full font-medium text-lg hover:bg-ryse-gray/50 transition-all flex items-center justify-center gap-2">
                👉 Join the Next Cohort
              </button>
            </div>

            <div className="space-y-4">
              {highlights.map((item, i) => (
                <motion.div 
                  key={item}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center gap-3 text-ryse-black/70"
                >
                  <div className="w-5 h-5 rounded-full bg-ryse-gold/10 flex items-center justify-center">
                    <Check size={12} className="text-ryse-gold" />
                  </div>
                  <span className="text-sm font-mono uppercase tracking-wider">{item}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="aspect-[4/5] rounded-[40px] overflow-hidden border border-ryse-black/5 shadow-2xl relative group">
              <img 
                src="https://picsum.photos/seed/speaker-hero/1000/1250" 
                alt="Speaker on stage" 
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-transparent to-transparent opacity-60" />
              
              {/* Floating UI element */}
              <div className="absolute bottom-10 left-10 right-10 p-8 bg-white/80 backdrop-blur-xl rounded-3xl border border-white shadow-2xl">
                <div className="flex items-center gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-ryse-gold flex items-center justify-center text-white">
                    <Check size={24} />
                  </div>
                  <div>
                    <div className="text-xs font-mono uppercase tracking-widest text-ryse-black/40">Status</div>
                    <div className="text-xl font-serif text-ryse-black">Confidence Activated</div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
