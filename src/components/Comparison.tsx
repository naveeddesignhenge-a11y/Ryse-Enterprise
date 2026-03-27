import { motion } from "motion/react";
import { X, Check } from "lucide-react";

export default function Comparison() {
  const alone = [
    "Fear of the stage",
    "Unclear message",
    "Lack of performance skills",
    "No professional media package",
    "Struggling to find stages",
    "Inconsistent audience impact"
  ];

  const withSupport = [
    "Commanding stage presence",
    "Crystal clear 'Idea Worth Spreading'",
    "Mastery of storytelling & delivery",
    "Professional 4K media assets",
    "Direct access to TEDx stages",
    "Unforgettable audience connection"
  ];

  return (
    <section className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
            The Choice
          </span>
          <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
            ALONE VS. <span className="text-ryse-gold">SUPPORT</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Alone */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-ryse-gray/50 p-12 rounded-3xl border border-ryse-black/5 relative overflow-hidden group shadow-sm"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-ryse-black/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]" />
            <h3 className="text-3xl mb-10 font-serif uppercase tracking-widest text-ryse-black/40">Doing It Alone</h3>
            <ul className="space-y-6">
              {alone.map((item) => (
                <li key={item} className="flex items-center gap-4 text-ryse-black/40 font-light">
                  <X size={20} className="text-red-500/50 shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* With Support */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="bg-ryse-gold/5 p-12 rounded-3xl border border-ryse-gold/20 relative overflow-hidden group shadow-xl"
          >
            <div className="absolute top-0 right-0 w-40 h-40 bg-ryse-gold/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-[80px]" />
            <h3 className="text-3xl mb-10 font-serif uppercase tracking-widest text-ryse-gold">With RYSE Support</h3>
            <ul className="space-y-6">
              {withSupport.map((item) => (
                <li key={item} className="flex items-center gap-4 text-ryse-black font-medium">
                  <Check size={20} className="text-ryse-gold shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
