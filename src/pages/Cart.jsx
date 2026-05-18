import { Link, useNavigate } from "react-router-dom";
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";

const Cart = () => {
  const { cartItems, updateQuantity, removeFromCart, getSubtotal } = useCart();
  const navigate = useNavigate();

  const subtotal = getSubtotal();
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const taxes = subtotal * 0.05; // 5% tax
  const total = subtotal + deliveryFee + taxes;

  if (cartItems.length === 0) {
    return (
      <div className="pt-32 pb-20 min-h-[80vh] flex flex-col items-center justify-center">
        <div className="w-32 h-32 bg-white/5 rounded-full flex items-center justify-center mb-6">
          <ShoppingBag size={64} className="text-slate-500" />
        </div>
        <h2 className="text-3xl font-poppins font-bold text-white mb-2">Your Cart is Empty</h2>
        <p className="text-slate-400 mb-8 max-w-md text-center">Looks like you haven't added any delicious food to your cart yet.</p>
        <Link to="/restaurants" className="bg-gradient-primary px-8 py-3 rounded-xl font-bold text-white hover:shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-1">
          Explore Restaurants
        </Link>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-8">Your <span className="text-railway-red">Cart</span></h1>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Cart Items List */}
          <div className="lg:w-2/3 space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="glass-dark p-4 rounded-2xl flex flex-col sm:flex-row items-center gap-6 relative">
                <img src={item.image} alt={item.name} className="w-full sm:w-32 h-32 object-cover rounded-xl shrink-0" />
                
                <div className="flex-1 w-full">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-poppins font-bold text-white">{item.name}</h3>
                    <button onClick={() => removeFromCart(item.id)} className="text-slate-500 hover:text-railway-red transition-colors p-2">
                      <Trash2 size={20} />
                    </button>
                  </div>
                  <p className="text-xl font-bold text-gold-accent mb-4">₹{item.price}</p>
                  
                  <div className="flex items-center gap-4 bg-white/5 w-fit rounded-xl px-2 py-1">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg transition-colors">
                      <Minus size={16} />
                    </button>
                    <span className="font-bold text-white w-6 text-center">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/10 rounded-lg transition-colors">
                      <Plus size={16} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Order Summary Sticky Card */}
          <div className="lg:w-1/3">
            <div className="glass-dark p-6 rounded-3xl sticky top-28 border border-white/10 shadow-2xl">
              <h3 className="text-xl font-poppins font-bold text-white mb-6 border-b border-white/10 pb-4">Order Summary</h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex justify-between text-slate-300">
                  <span>Subtotal</span>
                  <span className="font-medium text-white">₹{subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Delivery Fee</span>
                  <span className="font-medium text-white">₹{deliveryFee.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-300">
                  <span>Taxes (5%)</span>
                  <span className="font-medium text-white">₹{taxes.toFixed(2)}</span>
                </div>
              </div>
              
              <div className="border-t border-white/10 pt-4 mb-8">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-bold text-white">Total</span>
                  <span className="text-2xl font-bold text-gold-accent">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <button 
                onClick={() => navigate('/checkout')}
                className="w-full bg-gradient-primary py-4 rounded-xl font-bold text-white shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2"
              >
                Proceed to Checkout <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
