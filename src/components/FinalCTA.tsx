import { motion } from "motion/react";
import { ArrowRight, Sparkles, AlertCircle } from "lucide-react";

export default function FinalCTA() {
  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-32">
          {/* Fear Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-ryse-gray/10 p-12 rounded-[3rem] border border-ryse-black/5 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-red-500/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]" />
            <div className="flex items-center gap-3 text-red-500 mb-8">
              <AlertCircle size={24} />
              <span className="text-xs font-mono uppercase tracking-widest">The Risk</span>
            </div>
            <h3 className="text-4xl font-serif mb-6 text-ryse-black">What Happens If You Don’t Do This:</h3>
            <p className="text-xl text-ryse-black/60 font-light leading-relaxed italic">
              "You stay in the shadows. Your message remains unheard. Your impact is limited. The stage is waiting, but it won't wait forever."
            </p>
          </motion.div>

          {/* Success Section */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-ryse-gold/5 p-12 rounded-[3rem] border border-ryse-gold/20 relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-ryse-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]" />
            <div className="flex items-center gap-3 text-ryse-gold mb-8">
              <Sparkles size={24} />
              <span className="text-xs font-mono uppercase tracking-widest">The Reward</span>
            </div>
            <h3 className="text-4xl font-serif mb-6 text-ryse-black">What Happens If You Do:</h3>
            <p className="text-xl text-ryse-black/80 font-light leading-relaxed italic">
              "You RYSE. You command the stage. Your message resonates globally. You become the authority in your field."
            </p>
          </motion.div>
        </div>

        {/* Scarcity + Final CTA */}
        <div className="text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-ryse-black text-white p-16 md:p-24 rounded-[4rem] border border-ryse-gold/30 shadow-2xl relative overflow-hidden"
          >
            {/* Background glow */}
            <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-ryse-gold/10 rounded-full blur-[150px]" />
            
            <div className="relative z-10 max-w-4xl mx-auto">
              <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-8 block">
                ⏰ Limited Opportunity
              </span>
              <h2 className="text-5xl md:text-8xl mb-10 leading-[0.9] font-serif italic">
                Are you ready <br />
                to <span className="text-ryse-gold">RYSE?</span>
              </h2>
              <p className="text-xl md:text-2xl text-white/60 font-light mb-12 leading-relaxed text-balance">
                Our next cohort is limited to 12 participants to ensure personalized coaching and a high-end media experience.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
                <button className="w-full sm:w-auto px-10 py-6 bg-ryse-gold text-white rounded-full font-serif text-xl hover:bg-white hover:text-ryse-black transition-all duration-500 shadow-xl group flex items-center justify-center gap-3">
                  👉 Apply Now
                  <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </button>
                <button className="w-full sm:w-auto px-10 py-6 border border-white/20 text-white rounded-full font-serif text-xl hover:bg-white hover:text-ryse-black transition-all duration-500 flex items-center justify-center gap-3">
                  👉 Join the Next Cohort
                </button>
              </div>
              
              <p className="mt-16 text-ryse-gold font-serif text-2xl md:text-3xl italic opacity-80">
                “The stage is waiting for you. Are you ready to RYSE?”
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
