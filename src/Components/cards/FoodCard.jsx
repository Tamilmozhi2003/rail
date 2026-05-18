import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, Minus, Heart } from "lucide-react";
import { useCart } from "../../context/CartContext";

const FoodCard = ({ food, index }) => {
  const { cartItems, addToCart, updateQuantity } = useCart();
  const [isFavorite, setIsFavorite] = useState(false);

  // Check if item is already in cart
  const cartItem = cartItems.find(item => item.id === food.id);
  const quantity = cartItem ? cartItem.quantity : 0;

  const handleAdd = () => {
    addToCart(food);
  };

  const handleIncrease = () => {
    updateQuantity(food.id, quantity + 1);
  };

  const handleDecrease = () => {
    updateQuantity(food.id, quantity - 1);
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index ? index * 0.05 : 0 }}
      className="glass p-4 rounded-3xl group relative overflow-hidden flex flex-col h-full"
    >
      <button 
        onClick={() => setIsFavorite(!isFavorite)}
        className={`absolute top-6 right-6 z-10 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${isFavorite ? 'bg-railway-red text-white' : 'bg-white/20 backdrop-blur-md text-slate-300 hover:bg-railway-red hover:text-white'}`}
      >
        <Heart size={16} className={isFavorite ? 'fill-white' : ''} />
      </button>
      
      <div className="relative h-48 rounded-2xl overflow-hidden mb-4 shrink-0">
        <div className="absolute inset-0 bg-gradient-to-t from-deep-navy/80 to-transparent z-10" />
        <img 
          src={food.image} 
          alt={food.name} 
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div className="absolute bottom-3 left-3 z-20 flex gap-2">
          <span className={`w-4 h-4 rounded-sm flex items-center justify-center border ${food.isVeg ? 'border-green-500' : 'border-red-500'} bg-white`}>
            <span className={`w-2 h-2 rounded-full ${food.isVeg ? 'bg-green-500' : 'bg-red-500'}`}></span>
          </span>
          <span className="text-xs font-bold px-2 py-0.5 bg-black/50 backdrop-blur-md text-white rounded-md">
            ★ {food.rating}
          </span>
        </div>
      </div>
      
      <div className="flex flex-col flex-grow">
        <h3 className="text-lg font-poppins font-semibold text-white mb-1 line-clamp-1">{food.name}</h3>
        <p className="text-sm text-slate-400 mb-4 line-clamp-2 flex-grow">{food.description}</p>
        
        <div className="flex justify-between items-center mt-auto">
          <span className="text-xl font-bold text-gold-accent">₹{food.price}</span>
          
          {quantity === 0 ? (
            <button 
              onClick={handleAdd}
              className="px-4 py-2 bg-white/10 rounded-xl font-semibold text-white hover:bg-gradient-primary hover:shadow-lg hover:shadow-railway-red/30 transition-all"
            >
              Add
            </button>
          ) : (
            <div className="flex items-center gap-3 bg-gradient-primary rounded-xl px-2 py-1 shadow-lg">
              <button onClick={handleDecrease} className="w-6 h-6 flex items-center justify-center text-white hover:bg-white/20 rounded-md transition-colors">
                <Minus size={14} />
              </button>
              <span className="font-bold text-white w-4 text-center">{quantity}</span>
              <button onClick={handleIncrease} className="w-6 h-6 flex items-center justify-center text-white hover:bg-white/20 rounded-md transition-colors">
                <Plus size={14} />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default FoodCard;
