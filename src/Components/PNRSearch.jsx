import { Search, MapPin, Clock } from "lucide-react";
import { motion } from "framer-motion";

const PNRSearch = () => {
  return (
    <section className="py-12 -mt-16 relative z-20">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass-dark border border-white/10 rounded-3xl p-8 shadow-2xl max-w-4xl mx-auto"
        >
          <div className="text-center mb-6">
            <h2 className="text-2xl md:text-3xl font-poppins font-bold text-white mb-2">Check Train & Order Food</h2>
            <p className="text-slate-400">Enter your 10-digit PNR number to get started</p>
          </div>

          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-grow">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <span className="text-slate-400 font-bold tracking-widest text-lg">PNR</span>
              </div>
              <input 
                type="text" 
                placeholder="Enter 10 digit PNR number" 
                maxLength="10"
                className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-16 pr-4 text-white placeholder:text-slate-500 focus:outline-none focus:border-railway-red focus:ring-1 focus:ring-railway-red transition-all text-lg tracking-widest font-mono"
              />
            </div>
            <button className="bg-gradient-primary text-white font-bold py-4 px-8 rounded-2xl shadow-lg hover:shadow-railway-red/30 transition-all flex items-center justify-center gap-2 hover:-translate-y-1">
              <Search size={20} />
              Search
            </button>
          </div>

          {/* Dummy Active State info (Can be conditional) */}
          <div className="mt-8 pt-6 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400">
                <MapPin size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Upcoming Station</p>
                <p className="text-white font-bold text-lg">New Delhi (NDLS)</p>
              </div>
            </div>
            
            <div className="hidden md:block h-10 w-px bg-white/10"></div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center text-orange-400">
                <Clock size={24} />
              </div>
              <div>
                <p className="text-sm text-slate-400">Arrival Time</p>
                <p className="text-white font-bold text-lg">14:30 PM (On Time)</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PNRSearch;
