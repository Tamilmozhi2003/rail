import { motion } from "framer-motion";
import { Star, Clock, Tag } from "lucide-react";
import { Link } from "react-router-dom";

const RestaurantCard = ({ restaurant, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index ? index * 0.1 : 0 }}
      className="glass-dark rounded-3xl overflow-hidden border border-white/5 hover:border-white/20 transition-all hover:-translate-y-2 group flex flex-col h-full"
    >
      <Link to={`/restaurant/${restaurant.id}`} className="block relative h-56 overflow-hidden">
        <img 
          src={restaurant.image} 
          alt={restaurant.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <Star size={14} className="text-gold-accent fill-gold-accent" />
          <span className="text-sm font-bold text-deep-navy">{restaurant.rating}</span>
        </div>
        {restaurant.offer && (
          <div className="absolute bottom-4 left-4 bg-gradient-primary px-3 py-1 rounded-md flex items-center gap-1 shadow-lg">
            <Tag size={14} className="text-white" />
            <span className="text-xs font-bold text-white uppercase">{restaurant.offer}</span>
          </div>
        )}
      </Link>
      
      <div className="p-6 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/restaurant/${restaurant.id}`}>
            <h3 className="text-xl font-poppins font-bold text-white group-hover:text-railway-red transition-colors">{restaurant.name}</h3>
          </Link>
          <div className="flex items-center gap-1 text-slate-400 text-sm bg-white/5 px-2 py-1 rounded-md">
            <Clock size={14} />
            <span>{restaurant.deliveryTime}</span>
          </div>
        </div>
        
        <p className="text-slate-400 text-sm mb-4 line-clamp-1">{restaurant.location}</p>
        
        <div className="flex flex-wrap gap-2 mt-auto">
          {restaurant.cuisines.map(cuisine => (
            <span key={cuisine} className="text-xs text-slate-400 bg-white/5 px-2 py-1 rounded-md border border-white/5">
              {cuisine}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default RestaurantCard;
