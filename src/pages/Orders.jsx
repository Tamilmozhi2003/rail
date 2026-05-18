import { motion } from "framer-motion";
import { Package, Clock, MapPin, CheckCircle2, ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

const dummyOrders = [
  {
    id: "#RWY-84729",
    date: "18 May 2026, 08:30 PM",
    status: "Preparing",
    total: 829.50,
    restaurant: "Haldiram's",
    items: "2x Special Deluxe Thali, 1x Gulab Jamun",
    deliveryDetails: "PNR: 8374920183 | B4, Seat 42 | New Delhi (14:30 PM)"
  },
  {
    id: "#RWY-39281",
    date: "17 may 2026, 18:15 PM",
    status: "Delivered",
    total: 450.00,
    restaurant: "Domino's Pizza",
    items: "1x Chicken Pepperoni",
    deliveryDetails: "PNR: 9283746102 | A2, Seat 15 | Mumbai Central"
  }
];

const Orders = () => {
  return (
    <div className="pt-32 pb-20 min-h-screen ">
      <div className="container mx-auto px-6 md:px-12">
        <h1 className="text-3xl md:text-4xl font-poppins font-bold text-center text-white mb-8">My <span className="text-railway-red">Orders</span></h1>

        <div className="space-y-6 max-w-8xl ">
          {dummyOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-dark p-6 rounded-3xl border border-white/10"
            >
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6 border-b border-white/10 pb-4">
                <div>
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-xl font-poppins font-bold text-white">{order.restaurant}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold ${order.status === 'Delivered' ? 'bg-green-500/20 text-green-400' : 'bg-gold-accent/20 text-gold-accent'}`}>
                      {order.status}
                    </span>
                  </div>
                  <p className="text-sm text-slate-400">{order.date} • {order.id}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-400">Total Amount</p>
                  <p className="text-xl font-bold text-white">₹{order.total.toFixed(2)}</p>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-slate-300 mb-2">{order.items}</p>
                <div className="flex items-start gap-2 text-sm text-slate-400 bg-white/5 p-3 rounded-xl border border-white/5 inline-block">
                  <MapPin size={16} className="inline mr-1 text-railway-red" />
                  {order.deliveryDetails}
                </div>
              </div>

              {order.status === "Preparing" && (
                <div className="relative mb-6 pt-4">
                  {/* Tracking timeline */}
                  <div className="flex justify-between items-center relative z-10">
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-white mb-2"><CheckCircle2 size={16} /></div>
                      <span className="text-xs text-white">Accepted</span>
                    </div>
                    <div className="w-full h-1 bg-green-500/30 mx-2 mt-[-20px] rounded-full relative">
                      <div className="absolute top-0 left-0 h-full bg-green-500 rounded-full w-1/2"></div>
                    </div>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-gold-accent flex items-center justify-center text-white mb-2"><Clock size={16} /></div>
                      <span className="text-xs text-gold-accent font-bold">Preparing</span>
                    </div>
                    <div className="w-full h-1 bg-white/10 mx-2 mt-[-20px] rounded-full"></div>
                    <div className="flex flex-col items-center">
                      <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center text-slate-500 mb-2"><Package size={16} /></div>
                      <span className="text-xs text-slate-500">Delivering</span>
                    </div>
                  </div>
                </div>
              )}

              <div className="flex justify-end pt-4 border-t border-white/10">
                <button className="flex items-center gap-2 text-railway-red hover:text-white transition-colors font-medium">
                  {order.status === 'Delivered' ? 'Reorder' : 'Track Status'} <ChevronRight size={16} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Orders;
