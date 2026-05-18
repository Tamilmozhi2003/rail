import { useState } from "react";
import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Send } from "lucide-react";

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      alert("Message sent successfully!");
      e.target.reset();
    }, 1500);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-6">Get In <span className="text-railway-red">Touch</span></h1>
          <p className="text-lg text-slate-400 leading-relaxed">
            Have a question about your order or want to partner with us? Our 24/7 support team is here to help you.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Contact Info Cards */}
          <div className="lg:w-1/3 space-y-6">
            <div className="glass-dark p-8 rounded-3xl border border-white/10 flex items-start gap-4">
              <div className="p-3 bg-red-500/20 text-red-400 rounded-xl">
                <MapPin size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Head Office</h3>
                <p className="text-slate-400">123 Culinary Tower, Tech Park,<br/>New Delhi, India 110001</p>
              </div>
            </div>
            
            <div className="glass-dark p-8 rounded-3xl border border-white/10 flex items-start gap-4">
              <div className="p-3 bg-blue-500/20 text-blue-400 rounded-xl">
                <Phone size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Phone</h3>
                <p className="text-slate-400">+91 98765 43210<br/>+91 11 2345 6789</p>
              </div>
            </div>
            
            <div className="glass-dark p-8 rounded-3xl border border-white/10 flex items-start gap-4">
              <div className="p-3 bg-green-500/20 text-green-400 rounded-xl">
                <Mail size={24} />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">Email</h3>
                <p className="text-slate-400">support@railfoods.com<br/>partners@railfoods.com</p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:w-2/3 glass-dark p-8 md:p-10 rounded-[2.5rem] border border-white/10 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-64 h-64 bg-railway-red/10 rounded-full blur-[80px] -z-10" />
            
            <h2 className="text-2xl font-poppins font-bold text-white mb-8">Send us a Message</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Your Name</label>
                  <input type="text" required placeholder="John Doe" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-300 mb-2">Email Address</label>
                  <input type="email" required placeholder="john@example.com" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors" />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Subject</label>
                <input type="text" required placeholder="How can we help you?" className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-slate-300 mb-2">Message</label>
                <textarea required rows="4" placeholder="Write your message here..." className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors resize-none"></textarea>
              </div>
              
              <button 
                type="submit" 
                disabled={isSubmitting}
                className="bg-gradient-primary py-4 px-8 rounded-xl font-bold text-white shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-1 flex items-center gap-2 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isSubmitting ? "Sending..." : <><Send size={20} /> Send Message</>}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
