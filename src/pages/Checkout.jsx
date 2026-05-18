import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin, CreditCard, Train, ArrowRight, ShieldCheck } from "lucide-react";
import { useCart } from "../context/CartContext";

const Checkout = () => {
  const { getSubtotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);

  const subtotal = getSubtotal();
  const deliveryFee = subtotal > 0 ? 40 : 0;
  const taxes = subtotal * 0.05;
  const total = subtotal + deliveryFee + taxes;

  const [formData, setFormData] = useState({
    pnr: "",
    seatNo: "",
    coachNo: "",
    paymentMethod: "upi"
  });

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsProcessing(false);
      clearCart();
      navigate('/order-placed');
    }, 2000);
  };

  return (
    <div className="pt-32 pb-20 min-h-screen">
      <div className="container mx-auto px-6 md:px-12">
        <h1 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-8">Secure <span className="text-railway-red">Checkout</span></h1>

        <form onSubmit={handlePlaceOrder} className="flex flex-col lg:flex-row gap-12">
          <div className="lg:w-2/3 space-y-8">
            
            {/* Delivery Details */}
            <div className="glass-dark p-6 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <Train className="text-gold-accent" size={24} />
                <h2 className="text-xl font-poppins font-bold text-white">Delivery Details</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">10-Digit PNR Number *</label>
                  <input 
                    type="text" 
                    required 
                    maxLength="10"
                    value={formData.pnr}
                    onChange={(e) => setFormData({...formData, pnr: e.target.value})}
                    placeholder="Enter PNR" 
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Upcoming Station (Auto-detected)</label>
                  <div className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-slate-500 cursor-not-allowed flex items-center gap-2">
                    <MapPin size={16} /> New Delhi (NDLS)
                  </div>
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Coach Number *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. B4" 
                    value={formData.coachNo}
                    onChange={(e) => setFormData({...formData, coachNo: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Seat/Berth Number *</label>
                  <input 
                    type="text" 
                    required 
                    placeholder="e.g. 42" 
                    value={formData.seatNo}
                    onChange={(e) => setFormData({...formData, seatNo: e.target.value})}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-3 px-4 text-white focus:outline-none focus:border-railway-red transition-colors"
                  />
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="glass-dark p-6 rounded-3xl border border-white/10">
              <div className="flex items-center gap-3 mb-6 border-b border-white/10 pb-4">
                <CreditCard className="text-gold-accent" size={24} />
                <h2 className="text-xl font-poppins font-bold text-white">Payment Method</h2>
              </div>
              
              <div className="space-y-4">
                <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${formData.paymentMethod === 'upi' ? 'bg-railway-red/10 border-railway-red' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="upi" 
                    checked={formData.paymentMethod === 'upi'}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                    className="w-5 h-5 accent-railway-red"
                  />
                  <div>
                    <p className="text-white font-semibold">UPI (GPay, PhonePe, Paytm)</p>
                    <p className="text-sm text-slate-400">Fast and secure payment</p>
                  </div>
                </label>
                
                <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${formData.paymentMethod === 'card' ? 'bg-railway-red/10 border-railway-red' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="card" 
                    checked={formData.paymentMethod === 'card'}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                    className="w-5 h-5 accent-railway-red"
                  />
                  <div>
                    <p className="text-white font-semibold">Credit / Debit Card</p>
                    <p className="text-sm text-slate-400">Visa, MasterCard, RuPay</p>
                  </div>
                </label>
                
                <label className={`flex items-center gap-4 p-4 rounded-xl border cursor-pointer transition-colors ${formData.paymentMethod === 'cod' ? 'bg-railway-red/10 border-railway-red' : 'bg-white/5 border-white/10 hover:bg-white/10'}`}>
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod" 
                    checked={formData.paymentMethod === 'cod'}
                    onChange={(e) => setFormData({...formData, paymentMethod: e.target.value})}
                    className="w-5 h-5 accent-railway-red"
                  />
                  <div>
                    <p className="text-white font-semibold">Cash on Delivery</p>
                    <p className="text-sm text-slate-400">Pay when food arrives at your seat</p>
                  </div>
                </label>
              </div>
            </div>

          </div>

          <div className="lg:w-1/3">
            <div className="glass-dark p-6 rounded-3xl sticky top-28 border border-white/10 shadow-2xl">
              <h3 className="text-xl font-poppins font-bold text-white mb-6 border-b border-white/10 pb-4">Payment Summary</h3>
              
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
                  <span className="text-lg font-bold text-white">Total Amount</span>
                  <span className="text-2xl font-bold text-gold-accent">₹{total.toFixed(2)}</span>
                </div>
              </div>

              <div className="flex items-start gap-3 mb-6 text-sm text-slate-400 bg-green-500/10 p-3 rounded-lg border border-green-500/20">
                <ShieldCheck className="text-green-500 shrink-0 mt-0.5" size={18} />
                <p>Safe and secure checkout. 100% money-back guarantee if food is not delivered.</p>
              </div>

              <button 
                type="submit"
                disabled={isProcessing || total === 0}
                className="w-full bg-gradient-primary py-4 rounded-xl font-bold text-white shadow-lg hover:shadow-railway-red/30 transition-all hover:-translate-y-1 flex items-center justify-center gap-2 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {isProcessing ? (
                  <span className="flex items-center gap-2">
                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                    Processing...
                  </span>
                ) : (
                  <>Place Order <ArrowRight size={20} /></>
                )}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Checkout;
