import { motion } from "motion/react";
import { CheckCircle2, Gift } from "lucide-react";

export default function WalkAwayWith() {
  const deliverables = [
    "Professional Speaker Reel (Multi-cam)",
    "2 Professional Headshots (2 Looks)",
    "Interview Video (Speaker Q&A)",
    "B-Roll Footage (Behind the scenes)",
    "Your Signature Talk (Filmed LIVE)",
    "Speaker Kit & Media Kit",
    "TEDx Application Strategy",
    "Lifetime Access to RYSE Alumni Network"
  ];

  return (
    <section id="deliverables" className="py-32 bg-ryse-gray/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-white rounded-[3rem] p-12 md:p-20 border border-ryse-black/5 shadow-2xl relative overflow-hidden">
          {/* Decorative background element */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-ryse-gold/5 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2" />
          
          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
                🎁 What You Walk Away With
              </span>
              <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
                THE <span className="text-ryse-gold italic font-serif">COMPLETE</span> <br />
                SPEAKER KIT
              </h2>
              <p className="text-xl text-ryse-black/60 font-light mb-12 leading-relaxed">
                We don't just give you coaching; we give you the tools to build a career. You'll leave with a professional portfolio that usually takes years to build.
              </p>
              
              <div className="space-y-4">
                <div className="p-8 bg-ryse-black rounded-2xl border border-ryse-gold/30 shadow-xl">
                  <div className="flex items-center gap-3 text-ryse-gold mb-2">
                    <Gift size={20} />
                    <span className="text-xs font-mono uppercase tracking-widest">Incredible Value</span>
                  </div>
                  <div className="text-4xl font-serif text-white">
                    Total Value: <span className="text-ryse-gold">$15,000+</span>
                  </div>
                  <p className="text-white/40 text-sm mt-2 font-light italic">(Included in your tuition)</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {deliverables.map((item, index) => (
                <motion.div
                  key={item}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-start gap-3 group"
                >
                  <div className="mt-1 text-ryse-gold group-hover:scale-110 transition-transform">
                    <CheckCircle2 size={20} />
                  </div>
                  <span className="text-ryse-black/70 font-light leading-snug">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
