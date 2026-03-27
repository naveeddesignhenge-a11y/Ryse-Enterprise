import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      question: "How long is the program?",
      answer: "RYSE is an 8-week accelerator designed to take you from concept to stage-ready performance."
    },
    {
      question: "Where is the live bootcamp?",
      answer: "The 2-day live bootcamp is held in beautiful Scottsdale, AZ, at a professional studio and stage venue."
    },
    {
      question: "Do I need to have a talk ready?",
      answer: "No! We help you craft your signature talk from scratch, refining your core message and structure."
    },
    {
      question: "What if I’ve never spoken on stage before?",
      answer: "This is perfect for you. We build your confidence and skills from the ground up, providing a safe and professional environment to grow."
    },
    {
      question: "How many people are in each cohort?",
      answer: "We limit each cohort to 12 participants to ensure high-quality coaching and personalized production attention."
    }
  ];

  return (
    <section id="faq" className="py-32 bg-ryse-gray/5 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-ryse-gold font-mono text-xs tracking-[0.3em] uppercase mb-6 block">
            Common Questions
          </span>
          <h2 className="text-5xl md:text-7xl mb-10 leading-[0.9] text-ryse-black">
            FREQUENTLY <br />
            <span className="text-ryse-gold italic font-serif">ASKED</span>
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-white rounded-3xl border border-ryse-black/5 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full p-8 flex items-center justify-between text-left group"
              >
                <span className="text-xl md:text-2xl font-serif text-ryse-black group-hover:text-ryse-gold transition-colors">
                  {faq.question}
                </span>
                <div className="w-10 h-10 rounded-full bg-ryse-gray/50 flex items-center justify-center text-ryse-gold group-hover:bg-ryse-gold group-hover:text-white transition-all">
                  {openIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </div>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                  >
                    <div className="px-8 pb-8 text-lg text-ryse-black/50 font-light leading-relaxed border-t border-ryse-black/5 pt-6">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
