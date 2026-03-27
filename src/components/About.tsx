import { motion } from "motion/react";
import { Check } from "lucide-react";

export default function About() {
  const features = [
    "Craft a 5–10 minute signature talk",
    "Get coached by TEDx-level experts",
    "Learn how to apply for a TEDx talk",
    "Build real stage confidence",
    "Create your Speaker Kit & Media Kit",
    "Film your Speaker Reel & Interview Videos",
    "Speak LIVE on stage (professionally filmed)",
    "Professional Headshots with 2 looks",
    "Walk away with assets to get booked"
  ];

  return (
    <section id="about" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
              ✨ What RYSE Is
            </span>
            <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
              THE SPEAKER <span className="text-ryse-gold">ACCELERATOR</span>
            </h2>
            <p className="text-xl text-ryse-black/60 font-light mb-12 leading-relaxed">
              RYSE is an 8-week speaker accelerator designed to take you from “I want to speak”… to confidently delivering a polished, professional talk on stage—captured on video and ready to get you booked.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {features.map((feature, i) => (
                <motion.div 
                  key={feature}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="w-6 h-6 rounded-full bg-ryse-gold/10 flex items-center justify-center mt-1 shrink-0 group-hover:bg-ryse-gold group-hover:text-white transition-colors">
                    <Check size={14} className="text-ryse-gold group-hover:text-white" />
                  </div>
                  <span className="text-ryse-black/70 font-light leading-snug">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-[4/5] bg-ryse-gray rounded-3xl overflow-hidden border border-ryse-black/5 shadow-2xl relative">
              <img 
                src="https://picsum.photos/seed/speaker-about/800/1000" 
                alt="Speaker performance" 
                className="w-full h-full object-cover opacity-90 grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent" />
              
              <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur-xl p-8 rounded-2xl border border-ryse-black/5 shadow-xl">
                <div className="text-4xl font-serif font-bold text-ryse-gold mb-2 italic">8 Weeks</div>
                <div className="text-sm uppercase tracking-widest text-ryse-black/60 font-mono">To Stage Mastery</div>
              </div>
            </div>
            
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-ryse-gold/10 rounded-full blur-[60px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
