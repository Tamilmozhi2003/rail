import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { CheckCircle2, ArrowRight, Package } from "lucide-react";

const OrderPlaced = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen flex items-center justify-center">
      <div className="container mx-auto px-6 md:px-12 max-w-2xl text-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 20 }}
          className="w-32 h-32 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-8 relative"
        >
          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-green-500/20 rounded-full"
          />
          <CheckCircle2 size={64} className="text-green-500 relative z-10" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-white mb-4">Order Confirmed!</h1>
          <p className="text-lg text-slate-400 mb-8">
            Your delicious meal is being prepared. It will be delivered to your seat when your train arrives at the station.
          </p>

          <div className="glass-dark p-6 rounded-3xl border border-white/10 mb-8 max-w-sm mx-auto">
            <p className="text-sm text-slate-400 mb-1">Order ID</p>
            <p className="text-xl font-bold text-white mb-4">#RWY-{Math.floor(Math.random() * 90000) + 10000}</p>
            
            <p className="text-sm text-slate-400 mb-1">Estimated Delivery</p>
            <p className="text-xl font-bold text-gold-accent">14:30 PM (New Delhi)</p>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link to="/orders" className="w-full sm:w-auto px-8 py-4 bg-gradient-primary rounded-xl font-bold text-white shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
              <Package size={20} /> Track Order
            </Link>
            <Link to="/restaurants" className="w-full sm:w-auto px-8 py-4 glass text-white font-bold rounded-xl hover:bg-white/10 transition-all hover:-translate-y-1 flex items-center justify-center gap-2">
              Continue Shopping <ArrowRight size={20} />
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default OrderPlaced;
