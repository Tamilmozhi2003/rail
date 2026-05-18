import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, ChevronDown, MessageCircle, Phone, FileText } from "lucide-react";
import { Link } from "react-router-dom";

const faqs = [
  {
    question: "How do I place an order for my train journey?",
    answer: "Simply enter your 10-digit PNR number on the checkout page. We will automatically detect your train details, upcoming stations, and coach position to deliver food right to your seat."
  },
  {
    question: "What if my train is running late?",
    answer: "Don't worry! We track your train's live status. Our delivery executive will be at the station precisely when your train arrives, regardless of any delays."
  },
  {
    question: "Is the food prepared hygienically?",
    answer: "Absolutely. We only partner with FSSAI-approved restaurants that maintain the highest standards of hygiene and quality. Your food is packed in premium, spill-proof containers."
  },
  {
    question: "Can I cancel my order?",
    answer: "You can cancel your order up to 2 hours before the scheduled delivery time at the station for a full refund. Cancellations after that are not permitted as the food preparation would have already started."
  },
  {
    question: "What payment methods do you accept?",
    answer: "We accept all major payment methods including UPI (GPay, PhonePe, Paytm), Credit/Debit Cards, Net Banking, and Cash on Delivery (COD)."
  }
];

const HelpCenter = () => {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">How can we <span className="text-railway-red">help you?</span></h1>
          
          <div className="relative max-w-xl mx-auto mt-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              placeholder="Search for articles, questions, or topics..." 
              className="w-full bg-glass-dark border border-white/10 rounded-2xl py-4 pl-12 pr-4 text-white focus:outline-none focus:border-railway-red transition-colors text-lg"
            />
          </div>
        </div>

        {/* Support Options */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          <div className="glass-dark p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all text-center group">
            <div className="w-16 h-16 mx-auto bg-blue-500/20 text-blue-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <MessageCircle size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Live Chat</h3>
            <p className="text-slate-400 mb-6">Chat with our support team instantly.</p>
            <button className="text-blue-400 font-semibold hover:text-blue-300">Start Chat →</button>
          </div>
          
          <div className="glass-dark p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all text-center group">
            <div className="w-16 h-16 mx-auto bg-green-500/20 text-green-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Phone size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Phone Support</h3>
            <p className="text-slate-400 mb-6">Call us directly for urgent order issues.</p>
            <button className="text-green-400 font-semibold hover:text-green-300">Call Now →</button>
          </div>
          
          <div className="glass-dark p-8 rounded-3xl border border-white/5 hover:border-white/20 transition-all text-center group">
            <div className="w-16 h-16 mx-auto bg-purple-500/20 text-purple-400 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FileText size={32} />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Send a Ticket</h3>
            <p className="text-slate-400 mb-6">Drop us an email for general queries.</p>
            <Link to="/contact" className="text-purple-400 font-semibold hover:text-purple-300">Contact Us →</Link>
          </div>
        </div>

        {/* FAQs */}
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-poppins font-bold text-white mb-8 text-center">Frequently Asked Questions</h2>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div 
                key={index} 
                className="glass-dark border border-white/10 rounded-2xl overflow-hidden"
              >
                <button 
                  onClick={() => setOpenFaq(openFaq === index ? -1 : index)}
                  className="w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none"
                >
                  <span className="font-semibold text-white text-lg">{faq.question}</span>
                  <ChevronDown 
                    className={`text-slate-400 transition-transform duration-300 ${openFaq === index ? "rotate-180" : ""}`} 
                  />
                </button>
                
                <AnimatePresence>
                  {openFaq === index && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-5 pt-0 text-slate-400 leading-relaxed border-t border-white/5 mt-2 pt-4">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default HelpCenter;
