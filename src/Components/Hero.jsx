import { motion } from "framer-motion";
import { ChevronRight, Utensils } from "lucide-react";
import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();
  
  const buttons = [
  {
    title: "Order Now",
    path: "/restaurants",
    icon: <Utensils size={20} />,
    style:
      "bg-gradient-primary text-white shadow-[0_0_20px_rgba(220,38,38,0.4)] hover:shadow-[0_0_30px_rgba(220,38,38,0.6)]",
  },
  {
    title: "Track Order",
    path: "/orders",
    icon: <ChevronRight size={20} />,
    style:
      "glass text-white hover:bg-white/10 border border-white/10",
  },
];
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Gradient & Effects */}
      <div className="absolute inset-0 bg-deep-navy">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-railway-red/20 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-gold-accent/10 blur-[120px]" />
      </div>

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Content */}
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-white/10 text-sm font-medium text-gold-accent">
              <span className="w-2 h-2 rounded-full bg-gold-accent animate-pulse" />
              #1 Railway Food Delivery
            </div>
            
            <h1 className="text-5xl md:text-7xl font-poppins font-bold text-white leading-tight">
              Fresh Food <br />
              Delivered To Your <br />
              <span className="text-gradient">Train Seat 🚆</span>
            </h1>
            
            <p className="text-lg text-slate-300 max-w-lg leading-relaxed">
              Enjoy hygienic, delicious, and hot meals from top-rated restaurants across India. Enter your PNR and let us handle the rest.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
  {buttons.map((button, index) => (
    <button
      key={index}
      onClick={() => navigate(button.path)}
      className={`group px-8 py-4 rounded-xl font-bold text-lg hover:-translate-y-1 transition-all duration-300 flex items-center justify-center gap-2 ${button.style}`}
    >
      {button.title === "Order Now" && button.icon}

      {button.title}

      {button.title === "Track Order" && (
        <span className="group-hover:translate-x-1 transition-transform duration-300">
          {button.icon}
        </span>
      )}
    </button>
  ))}
</div>



            
            <div className="flex items-center gap-6 pt-4">
              <div className="flex -space-x-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="w-10 h-10 rounded-full border-2 border-deep-navy overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="text-white font-bold">10,000+ Users</p>
                <p className="text-slate-400">Trust our service</p>
              </div>
            </div>
          </motion.div>

          {/* Right Content - Visuals */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative h-[500px] lg:h-[600px] flex items-center justify-center"
          >
            {/* Main Image */}
            <div className="relative w-full max-w-md animate-float">
              <img 
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=1000&auto=format&fit=crop" 
                alt="Delicious Food" 
                className="rounded-full w-full h-full object-cover shadow-[0_20px_50px_rgba(0,0,0,0.5)] border-8 border-white/10"
              />
              
              {/* Floating Element 1 */}
              <motion.div 
                animate={{ y: [-10, 10, -10] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-10 -left-10 glass-dark p-4 rounded-2xl flex items-center gap-4 shadow-xl"
              >
                <div className="w-12 h-12 rounded-full bg-green-500/20 flex items-center justify-center">
                  <span className="text-2xl">⚡</span>
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Super Fast</p>
                  <p className="text-slate-400 text-xs">Delivery at seat</p>
                </div>
              </motion.div>

              {/* Floating Element 2 */}
              <motion.div 
                animate={{ y: [10, -10, 10] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-5 -right-5 glass-dark p-4 rounded-2xl flex items-center gap-4 shadow-xl"
              >
                <div className="w-12 h-12 rounded-full bg-yellow-500/20 flex items-center justify-center text-yellow-500 font-bold">
                  4.9★
                </div>
                <div>
                  <p className="text-white font-bold text-sm">Top Rated</p>
                  <p className="text-slate-400 text-xs">Hygiene certified</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
