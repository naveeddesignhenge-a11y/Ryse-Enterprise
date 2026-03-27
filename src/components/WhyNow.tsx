import { motion } from "motion/react";
import { Play, ArrowRight } from "lucide-react";

export default function WhyNow() {
  return (
    <section id="why-you-need-this" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
              🚀 Why You Need This
            </span>
            <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
              THE ASSETS TO <span className="text-ryse-gold italic font-serif">PROVE IT.</span>
            </h2>
            <p className="text-xl text-ryse-black/60 font-light mb-8 leading-relaxed">
              Most speakers have a great message but fail because they don’t have the assets to prove it. Meeting planners and event organizers won’t book you if they can’t see you in action.
            </p>
            
            <div className="flex flex-col gap-6 mt-12">
              <div className="flex items-center gap-4 p-6 bg-ryse-gray/10 rounded-2xl border border-ryse-black/5">
                <div className="w-12 h-12 rounded-full bg-ryse-gold flex items-center justify-center text-white shrink-0">
                  <Play size={20} fill="currentColor" />
                </div>
                <div>
                  <h4 className="font-serif text-lg text-ryse-black">From "I wish I could speak"</h4>
                  <p className="text-sm text-ryse-black/40">The dreamer phase</p>
                </div>
              </div>
              
              <div className="flex justify-center py-2">
                <ArrowRight className="text-ryse-gold rotate-90 lg:rotate-0" size={32} />
              </div>

              <div className="flex items-center gap-4 p-6 bg-ryse-gold/10 rounded-2xl border border-ryse-gold/20">
                <div className="w-12 h-12 rounded-full bg-ryse-black flex items-center justify-center text-ryse-gold shrink-0">
                  <span className="font-bold text-xl">!</span>
                </div>
                <div>
                  <h4 className="font-serif text-lg text-ryse-black">To "I am a speaker"</h4>
                  <p className="text-sm text-ryse-black/60">With the footage to prove it</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="aspect-video bg-ryse-black rounded-3xl overflow-hidden shadow-2xl relative group cursor-pointer">
              <img 
                src="https://picsum.photos/seed/speaker-video/1280/720" 
                alt="Speaker footage" 
                className="w-full h-full object-cover opacity-60 group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-24 h-24 rounded-full bg-ryse-gold/90 flex items-center justify-center text-white backdrop-blur-sm group-hover:scale-110 transition-transform">
                  <Play size={40} fill="currentColor" />
                </div>
              </div>
              <div className="absolute bottom-6 left-6 right-6">
                <div className="text-xs font-mono text-ryse-gold uppercase tracking-widest mb-2">Live Recording</div>
                <div className="text-2xl font-serif text-white">Your Signature Talk, Captured.</div>
              </div>
            </div>
            
            {/* Decorative glow */}
            <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-ryse-gold/20 rounded-full blur-[100px] -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
